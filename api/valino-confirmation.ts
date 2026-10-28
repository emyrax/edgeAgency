import { createHmac, timingSafeEqual } from 'node:crypto'
import {
  sendEnrollmentConfirmation,
  type EnrollmentEmailRecord,
} from './_lib/enrollmentEmail'

export const config = { maxDuration: 15 }

const MAX = {
  name: 120,
  email: 200,
  phone: 40,
  note: 500,
  short: 80,
}

const EMAIL_RE = /^\S+@\S+\.\S+$/
type TierId = 'early-bird' | 'regular' | 'vip'
const TIER_IDS = new Set<string>(['early-bird', 'regular', 'vip'])

const TIERS: Record<TierId, { name: string; price: number }> = {
  'early-bird': { name: 'Early Bird', price: 25_000 },
  regular: { name: 'Regular', price: 30_000 },
  vip: { name: 'VIP', price: 50_000 },
}

type TallyField = {
  key?: unknown
  label?: unknown
  type?: unknown
  value?: unknown
}

type TallyPayload = {
  eventId?: unknown
  eventType?: unknown
  data?: {
    responseId?: unknown
    formId?: unknown
    formName?: unknown
    fields?: unknown
  }
}

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

function normalizeKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

function safeEqual(received: string, expected: string): boolean {
  const a = Buffer.from(received)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

function verifySignature(raw: string, header: string | null, secret: string): boolean {
  if (!header) return false
  const received = header.trim()
  const base64 = createHmac('sha256', secret).update(raw).digest('base64')
  const hex = createHmac('sha256', secret).update(raw).digest('hex')
  return safeEqual(received, base64) || safeEqual(received, hex)
}

function textValue(value: unknown): string {
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number') return String(value)
  if (typeof value === 'boolean') return value ? 'true' : ''
  if (Array.isArray(value)) return value.map(textValue).filter(Boolean).join(', ')
  return ''
}

function findField(
  fields: TallyField[],
  keys: string[],
  labels: string[],
  types: string[] = [],
): TallyField | undefined {
  return fields.find((field) => {
    const key = typeof field.key === 'string' ? normalizeKey(field.key) : ''
    const label = typeof field.label === 'string' ? normalizeKey(field.label) : ''
    const type = typeof field.type === 'string' ? field.type.toUpperCase() : ''
    return (
      keys.includes(key) ||
      labels.some((candidate) => label === normalizeKey(candidate)) ||
      types.includes(type)
    )
  })
}

function resolveTier(value: unknown): { id: TierId; name: string; price: number } | null {
  const options = (Array.isArray(value) ? value : [value])
    .map(textValue)
    .filter(Boolean)

  if (options.length !== 1) return null

  const normalized = options[0].toLowerCase()
  if (TIER_IDS.has(normalized)) {
    const id = normalized as TierId
    return { id, ...TIERS[id] }
  }

  const matches: TierId[] = []
  if (normalized.includes('early')) matches.push('early-bird')
  if (normalized.includes('regular')) matches.push('regular')
  if (normalized.includes('vip')) matches.push('vip')

  if (matches.length !== 1) return null
  const id = matches[0]
  return { id, ...TIERS[id] }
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
      return json(405, { ok: false, error: { code: 'method-not-allowed', message: 'Use POST.' } })
    }

    const secret = process.env.TALLY_WEBHOOK_SECRET
    if (!secret) {
      return json(503, {
        ok: false,
        error: { code: 'server-config', message: 'Webhook secret is not configured.' },
      })
    }

    const raw = await req.text()
    if (!raw) {
      return json(400, { ok: false, error: { code: 'empty-body', message: 'Request body is empty.' } })
    }

    if (!verifySignature(raw, req.headers.get('tally-signature'), secret)) {
      return json(401, {
        ok: false,
        error: { code: 'invalid-signature', message: 'Invalid webhook signature.' },
      })
    }

    let payload: TallyPayload
    try {
      payload = JSON.parse(raw) as TallyPayload
    } catch {
      return json(400, { ok: false, error: { code: 'invalid-json', message: 'Body must be JSON.' } })
    }

    if (payload.eventType !== 'FORM_RESPONSE') {
      return json(200, { ok: true, ignored: true })
    }

    const data = payload.data
    if (!data || !Array.isArray(data.fields)) {
      return json(400, { ok: false, error: { code: 'invalid-payload', message: 'Missing form fields.' } })
    }

    const expectedFormId = process.env.TALLY_FORM_ID?.trim()
    const formId = textValue(data.formId)
    if (expectedFormId && formId !== expectedFormId) {
      return json(400, { ok: false, error: { code: 'wrong-form', message: 'Unexpected form.' } })
    }

    const fields = data.fields as TallyField[]
    const firstName = textValue(findField(fields, ['first_name'], ['First Name'])?.value)
    const lastName = textValue(findField(fields, ['last_name'], ['Last Name'])?.value)
    const fullName = (
      [firstName, lastName].filter(Boolean).join(' ').trim() ||
      textValue(findField(fields, ['full_name', 'name'], ['Full name', 'Name'])?.value)
    ).slice(0, MAX.name)
    const email = textValue(
      findField(fields, ['email'], ['Email', 'Email Address'], ['INPUT_EMAIL'])?.value,
    )
      .slice(0, MAX.email)
      .toLowerCase()
    const whatsappRaw = textValue(
      findField(
        fields,
        ['whatsapp', 'whatsapp_number', 'phone'],
        ['WhatsApp number', 'WhatsApp', 'Phone number', 'Phone'],
        ['INPUT_PHONE_NUMBER'],
      )?.value,
    ).slice(0, MAX.phone)
    const tier = resolveTier(
      findField(fields, ['tier'], ['Choose your tier?', 'Tier', 'Class fee', 'Package'])?.value,
    )
    const experience = textValue(
      findField(
        fields,
        ['experience'],
        ['Do you have any prior experience with Content Creation ?', 'Experience', 'Experience level'],
      )?.value,
    ).slice(0, MAX.short)
    const note = textValue(
      findField(
        fields,
        ['note', 'notes'],
        ['Any questions or special requests?', 'Anything we should know?', 'Note', 'Notes'],
      )?.value,
    ).slice(0, MAX.note)
    const source = 'community-valino-comdies'
    const whatsapp = normalizeWhatsApp(whatsappRaw)

    if (fullName.length < 2 || !EMAIL_RE.test(email) || !tier) {
      return json(400, {
        ok: false,
        error: { code: 'validation-failed', message: 'Required registration fields are invalid.' },
      })
    }

    const id = textValue(data.responseId) || textValue(payload.eventId) || `${Date.now()}`
    const enrollment: EnrollmentEmailRecord = {
      id,
      fullName,
      email,
      whatsapp,
      tier: tier.id,
      tierName: tier.name,
      price: tier.price,
      currency: 'NGN',
      experience,
      note,
      source,
    }

    const result = await sendEnrollmentConfirmation(enrollment)

    if (!result.configured) {
      console.error('Valino confirmation email is not configured:', result.error)
      return json(503, {
        ok: false,
        error: { code: 'email-config', message: 'Confirmation email is not configured.' },
      })
    }

    if (!result.sent) {
      console.error('Valino confirmation email failed:', result.error)
      return json(500, {
        ok: false,
        error: { code: 'email-failed', message: 'Confirmation email could not be sent.' },
      })
    }

    return json(200, { ok: true })
  },
}
