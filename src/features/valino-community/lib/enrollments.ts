import type { TierId } from '../data/courseData'

export type EnrollmentPayload = {
  fullName: string
  email: string
  whatsapp: string
  tier: TierId
  experience?: string
  note?: string
  consent: boolean
  startedAt: number
  honeypot?: string
}

export type EnrollmentResult =
  | { ok: true; id?: string }
  | { ok: false; error: string }

export async function submitEnrollment(payload: EnrollmentPayload): Promise<EnrollmentResult> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 15_000)

  try {
    const response = await fetch('/api/enrollments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    const data = (await response.json().catch(() => null)) as
      | { ok?: boolean; id?: string; error?: { message?: string } }
      | null

    if (!response.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error?.message ?? 'We could not complete your registration right now.',
      }
    }

    return { ok: true, id: data.id }
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof DOMException && error.name === 'AbortError'
          ? 'The request timed out. Please try again or continue on WhatsApp.'
          : 'We could not reach the server. Please try again or continue on WhatsApp.',
    }
  } finally {
    window.clearTimeout(timer)
  }
}
