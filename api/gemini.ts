import { buildGeminiSystemPrompt } from '../src/lib/chatPrompt'
import { parseModelCta } from '../src/lib/guardrails'

/**
 * Serverless Gemini proxy (Vercel function).
 * The key lives only in server env (GEMINI_API_KEY) — never in the client bundle.
 *
 *   POST /api/gemini            -> generateContent, body { message, history?, model?, system?, raw?, maxTokens?, temperature? }
 *   GET  /api/gemini?health=1   -> cheap models.list probe returning the real error on failure
 *
 *   raw=1 returns { text } untouched (no CTA parsing) and requires a system prompt —
 *   used by the admin AI tools. The normal chat path keeps the EDGE system prompt.
 */

type WireTurn = { role: 'user' | 'model'; text: string }

type RequestPayload = {
  message?: unknown
  history?: unknown
  model?: unknown
  system?: unknown
  raw?: unknown
  maxTokens?: unknown
  temperature?: unknown
}

const API_KEY = process.env.GEMINI_API_KEY?.trim() || ''
const DEFAULT_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.6-flash'
const SYSTEM_PROMPT = buildGeminiSystemPrompt()
const BASE = 'https://generativelanguage.googleapis.com/v1beta'
const MAX_SYSTEM_LENGTH = 6000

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

function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : NaN
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback
}

function clampNumber(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : NaN
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback
}

function extractText(data: GeminiSuccess): string {
  return data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim() || ''
}

const RAW_WINDOW_MS = 60_000
const RAW_MAX_PER_WINDOW = 60
let rawWindow: { start: number; count: number } | null = null

/** Cheap in-memory guard so the public raw endpoint can't burn the key indefinitely. */
function rawRateLimited(): boolean {
  const now = Date.now()
  if (!rawWindow || now - rawWindow.start >= RAW_WINDOW_MS) {
    rawWindow = { start: now, count: 1 }
    return false
  }
  rawWindow.count += 1
  return rawWindow.count > RAW_MAX_PER_WINDOW
}

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method === 'GET' && new URL(req.url).searchParams.get('health') === '1') {
      return health()
    }
    if (req.method !== 'POST') return json(405, { error: { code: 'method-not-allowed' } })
    if (!API_KEY) {
      return json(500, { error: { code: 'missing-key', message: 'GEMINI_API_KEY is not set on the server.' } })
    }

    let payload: RequestPayload
    try {
      payload = await req.json()
    } catch {
      return json(400, { error: { code: 'bad-body' } })
    }

    const message = typeof payload.message === 'string' ? payload.message.trim() : ''
    if (!message) return json(400, { error: { code: 'empty-message' } })

    const raw = payload.raw === true
    const system = typeof payload.system === 'string' ? payload.system.trim() : ''
    if (raw && !system) {
      return json(400, { error: { code: 'missing-system', message: 'raw=1 requires a system prompt.' } })
    }
    if (system.length > MAX_SYSTEM_LENGTH) {
      return json(400, { error: { code: 'system-too-long', message: `system prompt exceeds ${MAX_SYSTEM_LENGTH} chars.` } })
    }
    if (raw && rawRateLimited()) {
      return json(429, { error: { code: 'rate-limited', message: 'Too many raw requests — try again shortly.' } })
    }

    const model = typeof payload.model === 'string' && payload.model.trim() ? payload.model.trim() : DEFAULT_MODEL

    const history: WireTurn[] = (Array.isArray(payload.history) ? payload.history : [])
      .filter((t): t is WireTurn => Boolean(t) && ((t as WireTurn).role === 'user' || (t as WireTurn).role === 'model'))
      .map((t): WireTurn => ({ role: t.role, text: String(t.text ?? '') }))
      .filter((t) => t.text.length > 0)
      .slice(-12)
    history.push({ role: 'user', text: message })

    const generationConfig: Record<string, unknown> = {
      temperature: clampNumber(payload.temperature, 0.4, 0, 2),
      topP: 0.9,
      maxOutputTokens: clampInt(payload.maxTokens, 900, 16, 8192),
    }
    if (/2\.5/.test(model)) generationConfig.thinkingConfig = { thinkingBudget: 0 }

    const systemPrompt = raw || system ? system : SYSTEM_PROMPT

    const { status, data } = await geminiFetch(`/models/${model}:generateContent`, {
      body: {
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: history.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
        generationConfig,
      },
    })

    if (status < 200 || status >= 300) {
      return json(status, { error: toErrorBody(status, data, 'upstream Gemini error') })
    }

    const text = extractText(data)
    if (!text) return json(502, { error: { code: 'empty-response' } })

    if (raw) return json(200, { text })
    return json(200, parseModelCta(text))
  },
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