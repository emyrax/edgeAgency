import { cert, getApps, initializeApp, type ServiceAccount } from 'firebase-admin/app'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'

export const config = { maxDuration: 15 }

const MAX = {
  name: 120,
  email: 200,
  phone: 40,
  note: 500,
  short: 80,
}

const EMAIL_RE = /^\S+@\S+\.\S+$/

const TIERS: Record<string, { name: string; price: number }> = {
  'early-bird': { name: 'Early Bird', price: 20_000 },
  regular: { name: 'Regular', price: 30_000 },
  vip: { name: 'VIP', price: 50_000 },
}

const EXPERIENCE_OPTIONS = new Set([
  'Complete beginner',
  'Some experience',
  'Already creating content',
])

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

function db() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT
  if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT is not set on the server.')
  let sa: ServiceAccount & { project_id?: string }
  try {
    sa = JSON.parse(raw) as ServiceAccount & { project_id?: string }
  } catch {
    throw new Error('FIREBASE_SERVICE_ACCOUNT is not valid JSON.')
  }
  if (!getApps().length) {
    initializeApp({ credential: cert(sa), projectId: sa.project_id ?? sa.projectId })
  }
  return getFirestore()
}

function str(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function normalizeWhatsApp(value: string): string {
  const digits = value.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('234')) return `+${digits}`
  if (digits.startsWith('0')) return `+234${digits.slice(1)}`
  return `+${digits}`
}

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method !== 'POST') {
      return json(405, {
        ok: false,
        error: { code: 'method-not-allowed', message: 'Use POST.' },
      })
    }

    let body: Record<string, unknown>
    try {
      body = (await req.json()) as Record<string, unknown>
    } catch {
      return json(400, {
        ok: false,
        error: { code: 'invalid-json', message: 'Request body must be JSON.' },
      })
    }

    if (str(body.honeypot, 200)) {
      return json(200, { ok: true })
    }

    const fullName = str(body.fullName, MAX.name)
    const email = str(body.email, MAX.email).toLowerCase()
    const whatsappRaw = str(body.whatsapp, MAX.phone)
    const whatsapp = normalizeWhatsApp(whatsappRaw)
    const whatsappDigits = whatsapp.replace(/\D/g, '')
    const tierId = str(body.tier, MAX.short)
    const tier = TIERS[tierId]
    const experience = str(body.experience, MAX.short)
    const note = str(body.note, MAX.note)
    const startedAt = typeof body.startedAt === 'number' ? body.startedAt : 0

    if (
      fullName.length < 2 ||
      !EMAIL_RE.test(email) ||
      whatsappDigits.length < 10 ||
      whatsappDigits.length > 15 ||
      !tier ||
      body.consent !== true ||
      (experience.length > 0 && !EXPERIENCE_OPTIONS.has(experience))
    ) {
      return json(400, {
        ok: false,
        error: {
          code: 'validation-failed',
          message: 'Some required details are missing or invalid.',
        },
      })
    }

    if (body.note !== undefined && typeof body.note === 'string' && body.note.trim().length > MAX.note) {
      return json(400, {
        ok: false,
        error: { code: 'note-too-long', message: 'Please keep your note under 500 characters.' },
      })
    }

    if (startedAt && Date.now() - startedAt < 1_200) {
      return json(429, {
        ok: false,
        error: {
          code: 'too-fast',
          message: 'Please take a moment to review the form before submitting.',
        },
      })
    }

    let firestore
    try {
      firestore = db()
    } catch {
      return json(500, {
        ok: false,
        error: {
          code: 'server-config',
          message: 'Registration is temporarily unavailable. Please continue on WhatsApp.',
        },
      })
    }

    const ref = firestore.collection('enrollments').doc()

    try {
      await ref.set({
        fullName,
        email,
        whatsapp,
        whatsappRaw,
        tier: tierId,
        tierName: tier.name,
        price: tier.price,
        currency: 'NGN',
        experience,
        note,
        consent: true,
        source: 'valino-comdeis/community',
        status: 'new',
        userAgent: req.headers.get('user-agent')?.slice(0, 500) ?? '',
        referer: req.headers.get('referer')?.slice(0, 500) ?? '',
        createdAt: FieldValue.serverTimestamp(),
      })
    } catch {
      return json(502, {
        ok: false,
        error: {
          code: 'write-failed',
          message: 'We could not save your registration. Please try again or continue on WhatsApp.',
        },
      })
    }

    return json(200, { ok: true, id: ref.id })
  },
}
