import { buildGeminiSystemPrompt } from '../src/lib/chatPrompt'
import { parseModelCta } from '../src/lib/guardrails'

/**
 * Serverless Gemini proxy (Vercel function).
 * The key lives only in server env (GEMINI_API_KEY) — never in the client bundle.
 *
 *   POST /api/gemini            -> generateContent, body { message, history?, model? }
 *   GET  /api/gemini?health=1   -> cheap models.list probe returning the real error on failure
 */

type WireTurn = { role: 'user' | 'model'; text: string }

const API_KEY = process.env.GEMINI_API_KEY?.trim() || ''
const DEFAULT_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.6-flash'
const SYSTEM_PROMPT = buildGeminiSystemPrompt()
const BASE = 'https://generativelanguage.googleapis.com/v1beta'

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

type GoogleError = { error?: { status?: string; code?: string; reason?: string; message?: string } }
type GeminiSuccess = GoogleError & {
  candidates?: { content?: { parts?: { text?: string }[] } }[]
  models?: { name?: string }[]
}

function toErrorBody(status: number, data: GoogleError | null, fallback: string): {
  code: string
  reason?: string
  message?: string
} {
  const e = data?.error
  if (e) {
    return {
      code: e.status || e.code || `http-${status}`,
      reason: e.reason,
      message: e.message,
    }
  }
  return { code: `http-${status}`, message: fallback }
}

async function geminiFetch(
  path: string,
  init: { method?: string; body?: unknown; timeoutMs?: number } = {},
): Promise<{ status: number; data: GeminiSuccess }> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), init.timeoutMs ?? 20_000)
  try {
    const res = await fetch(`${BASE}${path}`, {
      method: init.method ?? 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY,
      },
      ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
      signal: controller.signal,
    })
    let data = {} as GeminiSuccess
    try {
      data = (await res.json()) as GeminiSuccess
    } catch {
      /* empty body */
    }
    return { status: res.status, data }
  } finally {
    clearTimeout(timer)
  }
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method === 'GET' && new URL(req.url).searchParams.get('health') === '1') {
    return health()
  }
  if (req.method !== 'POST') return json(405, { error: { code: 'method-not-allowed' } })
  if (!API_KEY) {
    return json(500, { error: { code: 'missing-key', message: 'GEMINI_API_KEY is not set on the server.' } })
  }

  let payload: { message?: unknown; history?: unknown; model?: unknown }
  try {
    payload = await req.json()
  } catch {
    return json(400, { error: { code: 'bad-body' } })
  }

  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  if (!message) return json(400, { error: { code: 'empty-message' } })

  const model = typeof payload.model === 'string' && payload.model.trim() ? payload.model.trim() : DEFAULT_MODEL

  const history: WireTurn[] = (Array.isArray(payload.history) ? payload.history : [])
    .filter((t): t is WireTurn => Boolean(t) && ((t as WireTurn).role === 'user' || (t as WireTurn).role === 'model'))
    .map((t): WireTurn => ({ role: t.role, text: String(t.text ?? '') }))
    .filter((t) => t.text.length > 0)
    .slice(-12)
  history.push({ role: 'user', text: message })

  const generationConfig: Record<string, unknown> = { temperature: 0.4, topP: 0.9, maxOutputTokens: 900 }
  if (/2\.5/.test(model)) generationConfig.thinkingConfig = { thinkingBudget: 0 }

  const { status, data } = await geminiFetch(`/models/${model}:generateContent`, {
    body: {
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: history.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
      generationConfig,
    },
  })

  if (status < 200 || status >= 300) {
    return json(status, { error: toErrorBody(status, data, 'upstream Gemini error') })
  }

  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim()
  if (!text) return json(502, { error: { code: 'empty-response' } })

  return json(200, parseModelCta(text))
}

async function health(): Promise<Response> {
  if (!API_KEY) {
    return json(500, { error: { code: 'missing-key', message: 'GEMINI_API_KEY is not set on the server.' } })
  }
  const { status, data } = await geminiFetch('/models?pageSize=1', { method: 'GET', timeoutMs: 10_000 })
  if (status < 200 || status >= 300) {
    return json(status, { ok: false, error: toErrorBody(status, data, 'Gemini health check failed') })
  }
  return json(200, { ok: true })
}