import { cert, getApps, initializeApp, type ServiceAccount } from 'firebase-admin/app'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'

export const config = { maxDuration: 15 }

const MAX = {
  name: 120,
  email: 200,
  company: 160,
  website: 300,
  short: 80,
  message: 4_000,
}

const TYPES = new Set(['demo', 'contact'])
const EMAIL_RE = /^\S+@\S+\.\S+$/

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

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method !== 'POST') {
      return json(405, { ok: false, error: { code: 'method-not-allowed', message: 'Use POST.' } })
    }

    let body: Record<string, unknown>
    try {
      body = (await req.json()) as Record<string, unknown>
    } catch {
      return json(400, { ok: false, error: { code: 'invalid-json', message: 'Request body must be JSON.' } })
    }

    if (str(body.honeypot, 200)) return json(200, { ok: true })

    const type = str(body.type, 20)
    const firstName = str(body.firstName, MAX.name)
    const lastName = str(body.lastName, MAX.name)
    const email = str(body.email, MAX.email).toLowerCase()
    const company = str(body.company, MAX.company)
    const message = str(body.message, MAX.message)

    if (
      !TYPES.has(type) ||
      firstName.length < 2 ||
      !EMAIL_RE.test(email) ||
      company.length < 2 ||
      body.consent !== true ||
      (type === 'contact' && message.length < 10)
    ) {
      return json(400, {
        ok: false,
        error: { code: 'validation-failed', message: 'Some required details are missing or invalid.' },
      })
    }

    const startedAt = typeof body.startedAt === 'number' ? body.startedAt : 0
    if (startedAt && Date.now() - startedAt < 1_000) {
      return json(429, {
        ok: false,
        error: { code: 'too-fast', message: 'Please take a moment to review the form before submitting.' },
      })
    }

    let firestore
    try {
      firestore = db()
    } catch (error) {
      return json(500, { ok: false, error: { code: 'server-config', message: (error as Error).message } })
    }

    const ref = firestore.collection('leads').doc()
    try {
      await ref.set({
        type,
        name: [firstName, lastName].filter(Boolean).join(' '),
        firstName,
        lastName,
        email,
        company,
        website: str(body.website, MAX.website),
        companySize: str(body.companySize, MAX.short),
        interest: str(body.interest, MAX.short),
        message,
        consent: true,
        source: type === 'demo' ? 'book-a-demo' : 'contact-us',
        status: 'new',
        userAgent: req.headers.get('user-agent')?.slice(0, 500) ?? '',
        referer: req.headers.get('referer')?.slice(0, 500) ?? '',
        createdAt: FieldValue.serverTimestamp(),
      })
    } catch (error) {
      return json(502, { ok: false, error: { code: 'write-failed', message: (error as Error).message } })
    }

    return json(200, { ok: true, id: ref.id })
  },
}
