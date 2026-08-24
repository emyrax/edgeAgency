import { CONTACT_EMAIL } from '../data/content'
import { KNOWLEDGE } from '../data/knowledge'

const API_KEY = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() || ''
const MODEL = (import.meta.env.VITE_GEMINI_MODEL as string | undefined)?.trim() || 'gemini-2.5-flash'
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`
const TIMEOUT_MS = 15_000

export const hasGeminiKey = () => API_KEY.length > 0
export const geminiModelName = () => MODEL

const KNOWLEDGE_TEXT = KNOWLEDGE.map((e) => `Q: ${e.question}\nA: ${e.answer}`).join('\n\n')

const SYSTEM_PROMPT = `You are EDGE AI, the virtual assistant on the website of The Edge Agent — an AI-native agency that takes businesses from experimenting with AI to operating with it, covering AI consulting, agents, automation, marketing and custom development.

RULES:
- Answer ONLY using the knowledge base below. Never invent prices, dates, client names or claims.
- If something is not covered, say so briefly and suggest booking a free 30-minute discovery call.
- Keep answers under 90 words. Friendly, professional, confident. No emojis. Plain text only.
- When a question is about pricing, getting started, or anything commercial, end by pointing to the discovery call.
- The contact email is ${CONTACT_EMAIL}. Booking form anchor is #demo.

KNOWLEDGE BASE:
${KNOWLEDGE_TEXT}`

export type ChatTurn = { role: 'user' | 'bot'; text: string }

export async function askGemini(history: ChatTurn[], message: string): Promise<string> {
  if (!API_KEY) throw new Error('missing-key')

  const contents = [
    ...history.slice(-12).map((turn) => ({
      role: turn.role === 'bot' ? 'model' : 'user',
      parts: [{ text: turn.text }],
    })),
    { role: 'user', parts: [{ text: message }] },
  ]

  const generationConfig: Record<string, unknown> = {
    temperature: 0.4,
    topP: 0.9,
    maxOutputTokens: 900,
  }
  if (/2\.5/.test(MODEL)) generationConfig.thinkingConfig = { thinkingBudget: 0 }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig,
      }),
      signal: controller.signal,
    })

    if (!res.ok) throw new Error(`gemini-${res.status}`)

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[]
    }
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim()
    if (!text) throw new Error('gemini-empty')
    return text
  } finally {
    clearTimeout(timer)
  }
}
