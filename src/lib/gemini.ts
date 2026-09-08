import { parseModelCta, type ChatAnswer } from './guardrails'
import { buildGeminiSystemPrompt } from './chatPrompt'

/**
 * Gemini is authenticated on the server. The client tries the serverless proxy
 * first (key never ships in the bundle, and server-side errors are parseable),
 * then falls back to a direct call only when a VITE key is configured.
 */
export const PROXY_URL = (import.meta.env.VITE_GEMINI_PROXY as string | undefined)?.trim() || '/api/gemini'
const API_KEY = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() || ''
const MODEL = (import.meta.env.VITE_GEMINI_MODEL as string | undefined)?.trim() || 'gemini-3.6-flash'
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`
const RUN_TIMEOUT_MS = 20_000

const SYSTEM_PROMPT = buildGeminiSystemPrompt()

export type GeminiHealth = {
  state: 'off' | 'checking' | 'ok' | 'degraded'
  label: string
  detail?: string
}

export const hasGeminiKey = () => API_KEY.length > 0
export const geminiModelName = () => MODEL

export type ChatTurn = { role: 'user' | 'bot'; text: string }
type WireTurn = { role: 'user' | 'model'; text: string }

function buildContents(history: ChatTurn[], message: string): WireTurn[] {
  return [
    ...history.slice(-12).map((turn): WireTurn => ({
      role: turn.role === 'bot' ? 'model' : 'user',
      text: turn.text,
    })),
    { role: 'user', text: message },
  ]
}

function generationConfig(): Record<string, unknown> {
  const cfg: Record<string, unknown> = {
    temperature: 0.4,
    topP: 0.9,
    maxOutputTokens: 900,
  }
  if (/2\.5/.test(MODEL)) cfg.thinkingConfig = { thinkingBudget: 0 }
  return cfg
}

/** Fetch helper with timeout. Returns parsed JSON or throws. */
async function postJson(url: string, body: unknown, headers: Record<string, string>): Promise<any> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), RUN_TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    if (!res.ok) {
      let reason = `http-${res.status}`
      try {
        const errBody = (await res.json()) as { error?: { status?: string; code?: string; reason?: string; message?: string } }
        const e = errBody.error
        if (e) {
          reason = [
            e.code || e.status || `http-${res.status}`,
            e.reason,
            e.message,
          ].filter(Boolean).join(' — ')
        }
      } catch {
        /* non-JSON error body */
      }
      throw new Error(reason)
    }
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

function extractText(data: { candidates?: { content?: { parts?: { text?: string }[] } }[] }): string {
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim()
  if (!text) throw new Error('empty-response')
  return text
}

async function callGeminiDirect(history: ChatTurn[], message: string): Promise<ChatAnswer> {
  if (!API_KEY) throw new Error('missing-key')
  const body = {
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: buildContents(history, message).map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
    generationConfig: generationConfig(),
  }
  const data = await postJson(ENDPOINT, body, { 'x-goog-api-key': API_KEY })
  return parseModelCta(extractText(data))
}

async function callGeminiProxy(history: ChatTurn[], message: string): Promise<ChatAnswer> {
  const data = await postJson(
    PROXY_URL,
    { history: buildContents(history, message), model: MODEL },
    {},
  )
  if (typeof data?.text !== 'string') {
    throw new Error(data?.error?.reason || data?.error?.code || 'bad-proxy-response')
  }
  return { text: data.text, cta: data.cta }
}

/** Ask Gemini, preferring the server proxy, falling back to a direct call, then to the knowledge base. */
export async function askGemini(history: ChatTurn[], message: string): Promise<ChatAnswer> {
  const errors: string[] = []
  if (PROXY_URL) {
    try {
      return await callGeminiProxy(history, message)
    } catch (err) {
      errors.push(`proxy:${(err as Error).message}`)
    }
  }
  if (API_KEY) {
    try {
      return await callGeminiDirect(history, message)
    } catch (err) {
      errors.push(`direct:${(err as Error).message}`)
    }
  }
  throw new Error(errors.join(' | ') || 'missing-key')
}

/**
 * Cheap availability probe. Hits the proxy's health route (models.list server-side);
 * drives the chat header live/offline indicator with a real answer, not just "key present".
 */
export async function checkGeminiHealth(): Promise<GeminiHealth> {
  if (!PROXY_URL && !API_KEY) return { state: 'off', label: 'knowledge base only' }
  if (!PROXY_URL) return { state: 'ok', label: 'live · Gemini' }
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 8_000)
    const res = await fetch(PROXY_URL + '?health=1', { method: 'GET', signal: controller.signal })
    clearTimeout(timer)
    if (res.ok) {
      const data = (await res.json()) as { ok?: boolean }
      return { state: data.ok === false ? 'degraded' : 'ok', label: 'live · Gemini' }
    }
    let detail = `http-${res.status}`
    try {
      const body = (await res.json()) as { error?: { code?: string; reason?: string; message?: string } }
      if (body.error) detail = [body.error.code, body.error.reason, body.error.message].filter(Boolean).join(' — ')
    } catch {
      /* ignore */
    }
    return { state: 'degraded', label: 'AI unavailable — using knowledge base', detail }
  } catch (err) {
    return { state: 'degraded', label: 'AI unavailable — using knowledge base', detail: (err as Error).message }
  }
}