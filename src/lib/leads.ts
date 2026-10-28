export type LeadType = 'demo' | 'contact'

export type LeadPayload = {
  type: LeadType
  firstName: string
  lastName?: string
  email: string
  company?: string
  website?: string
  companySize?: string
  interest?: string
  message?: string
  consent: boolean
  source: LeadType
  startedAt: number
  honeypot?: string
}

export type LeadResult = { ok: true; id?: string } | { ok: false; error: string }

export async function submitLead(payload: LeadPayload): Promise<LeadResult> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 15_000)

  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    const data = (await response.json().catch(() => null)) as
      | { ok?: boolean; id?: string; error?: { message?: string } }
      | null

    if (!response.ok) {
      return { ok: false, error: data?.error?.message ?? 'We could not send your request right now.' }
    }

    return { ok: true, id: data?.id }
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof DOMException && error.name === 'AbortError'
          ? 'The request timed out. Please try again.'
          : 'We could not reach the server. Please try again.',
    }
  } finally {
    window.clearTimeout(timer)
  }
}
