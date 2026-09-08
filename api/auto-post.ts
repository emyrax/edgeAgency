import { cert, getApps, initializeApp, type ServiceAccount } from 'firebase-admin/app'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'

/**
 * Server-side AI autopilot cron (Vercel Cron → GET/POST /api/auto-post).
 * Mirrors the client-side runAutoPostOnce writer contract in src/lib/autoPost.ts.
 *
 * Env vars required on Vercel:
 *   GEMINI_API_KEY              Gemini key (same one the /api/gemini proxy uses)
 *   FIREBASE_SERVICE_ACCOUNT    Firebase service-account JSON (string) — Service accounts > Generate new private key
 * Optional:
 *   GEMINI_MODEL                default gemini-3.6-flash
 *   CRON_SECRET                 bearer token for manual invocation
 *
 * Guarded by the x-vercel-cron header (set automatically on cron hits), the shared
 * settings doc (enabled + interval), and an in-function due check so it never
 * double-writes if the platform retries.
 */

export const config = { maxDuration: 60 }

const API_KEY = process.env.GEMINI_API_KEY?.trim() || ''
const DEFAULT_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.6-flash'
const BASE = 'https://generativelanguage.googleapis.com/v1beta'
const MAX_POSTS = 5

const BRAND_CONTEXT = `The Edge Agent — an AI-native agency that takes businesses from experimenting with AI to operating with it.
Services: AI consulting & strategy audits, custom AI agents, AI automation (n8n/Make/Zapier + LLMs), AI marketing, custom development.
Voice: expert but plain-English, confident, no hype, practical. Audience: business owners and operations/marketing leaders who are not engineers.
Website: theedgeagent.com`

type TrendTopic = { title: string; summary: string; relevance: number; headline: string }
type MetaTags = { metaTitle: string; metaDescription: string; tags: string[] }

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function estimateReadingTime(html: string): string {
  const words = html.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / 200))} min read`
}

function stripFence(text: string): string {
  const m = text.match(/```(?:html)?\s*([\s\S]*?)```/)
  return (m ? m[1] : text).trim()
}

function extractJson<T>(text: string): T {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  const raw = fenced ? fenced[1] : text
  const start = raw.search(/[[{]/)
  if (start === -1) throw new Error('no-json')
  const candidate = raw.slice(start)
  const lastCurly = Math.max(candidate.lastIndexOf('}'), candidate.lastIndexOf(']'))
  return JSON.parse(candidate.slice(0, lastCurly + 1)) as T
}

async function gemini(systemPrompt: string, userPrompt: string, maxTokens: number): Promise<string> {
  if (!API_KEY) throw new Error('GEMINI_API_KEY is not set on the server.')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 55_000)
  try {
    const res = await fetch(`${BASE}/models/${DEFAULT_MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: { temperature: 0.7, topP: 0.95, maxOutputTokens: maxTokens },
      }),
      signal: controller.signal,
    })
    let text = ''
    try {
      text = await res.text()
    } catch {
      /* empty */
    }
    if (!res.ok) {
      const msg = (() => {
        try {
          return (JSON.parse(text) as { error?: { message?: string } }).error?.message
        } catch {
          return text.slice(0, 200)
        }
      })()
      throw new Error(`gemini-${res.status}${msg ? `: ${msg}` : ''}`)
    }
    const data = JSON.parse(text) as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
    const out = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim()
    if (!out) throw new Error('gemini-empty')
    return out
  } finally {
    clearTimeout(timer)
  }
}

const WRITER_SYSTEM = `You are the senior content writer for ${BRAND_CONTEXT}.
Write blog post content as clean semantic HTML only: <p>, <h2>, <h3>, <ul>, <ol>, <li>, <strong>, <em>, <a href="...">.
Rules:
- Start directly with an introductory <p>. Never include <h1>, <html>, <head> or markdown.
- Use <h2> section headings every 150-250 words.
- Bold key terms sparingly with <strong>.
- No emojis, no lorem ipsum, no meta commentary like "here is your article".
- Ground claims in widely known facts about the topic; avoid invented statistics or fake client stories.`

async function getTrendingTopics(niches: string[]): Promise<TrendTopic[]> {
  const out = await gemini(
    `You track what businesses are searching for around ${BRAND_CONTEXT}. You reason from your training knowledge of recent developments and evergreen demand patterns in AI agents, automation, consulting and marketing.`,
    `Niches: ${niches.join(', ') || 'AI agents, automation'}\nList 8 trending / high-demand blog topics right now for this audience.\nReturn ONLY JSON array: [{"title":"topic","summary":"why it's trending, 1-2 sentences","relevance":<0-100 integer>,"headline":"suggested blog headline"}] sorted by relevance descending.`,
    1000,
  )
  const parsed = extractJson<TrendTopic[]>(out)
  return parsed
    .filter((t) => t && t.title)
    .map((t) => ({ ...t, relevance: Math.min(100, Math.max(0, Number(t.relevance) || 50)) }))
    .sort((a, b) => b.relevance - a.relevance)
}

async function generateDraft(topic: string, wordCount: number): Promise<string> {
  const html = await gemini(
    WRITER_SYSTEM,
    `Write a complete blog post of roughly ${wordCount} words about:\n"${topic}"\n\nTarget audience and brand context:\n${BRAND_CONTEXT}\n\nStructure: hook intro, 4-6 substantive <h2> sections (some with lists), a practical "bottom line" close. Output ONLY the HTML.`,
    8192,
  )
  return stripFence(html)
}

async function generateMetaTags(title: string, html: string): Promise<MetaTags> {
  const out = await gemini(
    `You are an SEO specialist for ${BRAND_CONTEXT}.`,
    `For the blog post titled "${title}", generate SEO metadata.\nContent preview:\n${html.replace(/<[^>]*>/g, ' ').slice(0, 2500)}\n\nReturn ONLY JSON: {"metaTitle": "<=60 chars", "metaDescription": "140-158 chars", "tags": ["3-5 tags"]}`,
    400,
  )
  const parsed = extractJson<{ metaTitle?: unknown; metaDescription?: unknown; tags?: unknown }>(out)
  return {
    metaTitle: String(parsed.metaTitle ?? title).slice(0, 70),
    metaDescription: String(parsed.metaDescription ?? '').slice(0, 165),
    tags: Array.isArray(parsed.tags) ? parsed.tags.map(String).slice(0, 6) : [],
  }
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

type Settings = {
  enabled: boolean
  intervalHours: number
  niches: string[]
  wordCount: number
  lastRunAt: Date | null
  lastPosts: { title: string; slug: string; at: Date | null }[]
}

async function readSettings(firestore: ReturnType<typeof db>): Promise<Settings | null> {
  const snap = await firestore.doc('settings/autoPost').get()
  if (!snap.exists) return null
  const d = snap.data() ?? {}
  const toDate = (v: unknown): Date | null => {
    if (!v) return null
    if (typeof (v as { toDate?: unknown }).toDate === 'function') return (v as { toDate: () => Date }).toDate()
    if (typeof v === 'string') {
      const dt = new Date(v)
      return Number.isNaN(dt.getTime()) ? null : dt
    }
    return null
  }
  const posts = Array.isArray(d.lastPosts)
    ? d.lastPosts
        .map((p: Record<string, unknown>) =>
          p && typeof p === 'object' && typeof (p as Record<string, unknown>).title === 'string' && typeof (p as Record<string, unknown>).slug === 'string'
            ? { title: String(p.title), slug: String(p.slug), at: toDate(p.at) }
            : null,
        )
        .filter((p: { title: string; slug: string; at: Date | null } | null): p is { title: string; slug: string; at: Date | null } => p !== null)
    : []
  return {
    enabled: d.enabled === true,
    intervalHours: Number(d.intervalHours) || 24,
    niches: Array.isArray(d.niches) && d.niches.length ? d.niches.map(String) : [],
    wordCount: Number(d.wordCount) || 900,
    lastRunAt: toDate(d.lastRunAt),
    lastPosts: posts,
  }
}

export default async function handler(req: Request): Promise<Response> {
  // Guard: only Vercel Cron or a caller holding CRON_SECRET may trigger generation.
  if (req.headers.get('x-vercel-cron') !== '1') {
    const auth = req.headers.get('authorization') ?? ''
    const secret = process.env.CRON_SECRET
    if (!secret || auth !== `Bearer ${secret}`) {
      return json(401, { error: { code: 'unauthorized' } })
    }
  }
  if (req.method !== 'GET' && req.method !== 'POST') return json(405, { error: { code: 'method-not-allowed' } })

  let firestore
  try {
    firestore = db()
  } catch (err) {
    return json(500, { error: { code: 'server-config', message: (err as Error).message } })
  }

  let settings: Settings | null
  try {
    settings = await readSettings(firestore)
  } catch (err) {
    return json(500, { error: { code: 'settings-read-failed', message: (err as Error).message } })
  }

  if (!settings) return json(200, { ok: true, skipped: 'no-config' })
  if (!settings.enabled) return json(200, { ok: true, skipped: 'disabled' })
  if (!settings.niches.length) return json(200, { ok: true, skipped: 'no-niches' })

  const now = Date.now()
  const due = !settings.lastRunAt || now - settings.lastRunAt.getTime() >= settings.intervalHours * 3600_000
  if (!due) return json(200, { ok: true, skipped: 'not-due' })

  try {
    const topics = await getTrendingTopics(settings.niches)
    const topic = topics[0]
    if (!topic) throw new Error('No trending topics returned.')
    const html = await generateDraft(topic.headline, settings.wordCount)
    const meta = await generateMetaTags(topic.headline, html)
    const excerpt = meta.metaDescription || topic.summary
    const slugBase = topic.headline
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 80)
    const slug = `${slugBase}-${Date.now().toString(36)}`

    const postsRef = firestore.collection('blogPosts').doc()
    await postsRef.set(
      {
        slug,
        title: topic.headline,
        excerpt,
        content: html,
        author: 'EDGE AI Writer',
        authorRole: 'AI-Native Agency',
        tags: meta.tags.length ? meta.tags : settings.niches.slice(0, 3),
        status: 'draft',
        publishedAt: null,
        scheduledAt: null,
        readingTime: estimateReadingTime(html),
        seo: {
          metaTitle: meta.metaTitle,
          metaDescription: meta.metaDescription,
          focusKeyword: '',
          ogImage: '',
        },
        aiGenerated: true,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    )

    const run = { title: topic.headline, slug, at: new Date() }
    await firestore.doc('settings/autoPost').set(
      {
        lastRunAt: FieldValue.serverTimestamp(),
        lastGeneratedTitle: topic.headline,
        lastGeneratedSlug: slug,
        lastError: '',
        lastErrorAt: null,
        lastPosts: [run, ...(settings.lastPosts ?? [])].slice(0, MAX_POSTS),
      },
      { merge: true },
    )

    return json(200, { ok: true, title: topic.headline, slug })
  } catch (err) {
    const message = (err as Error).message || 'unknown'
    await firestore
      .doc('settings/autoPost')
      .set({ lastError: message, lastErrorAt: FieldValue.serverTimestamp() }, { merge: true })
      .catch(() => {})
    return json(502, { error: { code: 'generation-failed', message } })
  }
}