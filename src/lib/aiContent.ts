import { hasGeminiKey, geminiModelName } from './gemini'

const PROXY_URL = (import.meta.env.VITE_GEMINI_PROXY as string | undefined)?.trim() || '/api/gemini'

const ENDPOINT = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`

const TIMEOUT_MS = 60_000

export const aiAvailable = () => Boolean(PROXY_URL) || hasGeminiKey()

const BRAND_CONTEXT = `The Edge Agent — an AI-native agency that takes businesses from experimenting with AI to operating with it.
Services: AI consulting & strategy audits, custom AI agents, AI automation (n8n/Make/Zapier + LLMs), AI marketing, custom development.
Voice: expert but plain-English, confident, no hype, practical. Audience: business owners and operations/marketing leaders who are not engineers.
Website: theedgeagent.com`

export type AiResult = { text: string }

async function callGemini(systemPrompt: string, userPrompt: string, maxTokens = 4096): Promise<string> {
  const errors: string[] = []
  if (PROXY_URL) {
    try {
      return await callGeminiViaProxy(systemPrompt, userPrompt, maxTokens)
    } catch (err) {
      errors.push(`proxy:${(err as Error).message}`)
    }
  }
  if (hasGeminiKey()) {
    try {
      return await callGeminiDirect(systemPrompt, userPrompt, maxTokens)
    } catch (err) {
      errors.push(`direct:${(err as Error).message}`)
    }
  }
  throw new Error(errors.join(' | ') || 'missing-key')
}

async function callGeminiViaProxy(systemPrompt: string, userPrompt: string, maxTokens: number): Promise<string> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(`${PROXY_URL}?raw=1`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userPrompt,
        system: systemPrompt,
        model: geminiModelName(),
        raw: true,
        maxTokens,
        temperature: 0.7,
      }),
      signal: controller.signal,
    })
    if (!res.ok) {
      let reason = `proxy-${res.status}`
      try {
        const body = (await res.json()) as { error?: { code?: string; reason?: string; message?: string } }
        if (body.error) reason = [body.error.code, body.error.reason, body.error.message].filter(Boolean).join(' — ')
      } catch {
        /* non-JSON error body */
      }
      throw new Error(reason)
    }
    const data = (await res.json()) as { text?: string }
    const text = (data.text ?? '').trim()
    if (!text) throw new Error('proxy-empty')
    return text
  } finally {
    clearTimeout(timer)
  }
}

async function callGeminiDirect(systemPrompt: string, userPrompt: string, maxTokens: number): Promise<string> {
  const API_KEY = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() || ''
  if (!API_KEY) throw new Error('missing-key')
  const MODEL = (import.meta.env.VITE_GEMINI_MODEL as string | undefined)?.trim() || 'gemini-3.6-flash'

  const generationConfig: Record<string, unknown> = {
    temperature: 0.7,
    topP: 0.95,
    maxOutputTokens: maxTokens,
  }
  if (/2\.5/.test(MODEL)) generationConfig.thinkingConfig = { thinkingBudget: 0 }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(ENDPOINT(MODEL), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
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
  // find matching end by trying progressively shorter slices ending at last bracket
  const lastCurly = Math.max(candidate.lastIndexOf('}'), candidate.lastIndexOf(']'))
  return JSON.parse(candidate.slice(0, lastCurly + 1)) as T
}

const WRITER_SYSTEM = `You are the senior content writer for ${BRAND_CONTEXT}.
Write blog post content as clean semantic HTML only: <p>, <h2>, <h3>, <ul>, <ol>, <li>, <strong>, <em>, <a href="...">.
Rules:
- Start directly with an introductory <p>. Never include <h1>, <html>, <head> or markdown.
- Use <h2> section headings every 150-250 words.
- Bold key terms sparingly with <strong>.
- No emojis, no lorem ipsum, no meta commentary like "here is your article".
- Ground claims in widely known facts about the topic; avoid invented statistics or fake client stories.`

export async function generateDraft(topic: string, focusKeyword?: string, wordCount = 900): Promise<string> {
  const kw = focusKeyword ? `\nPrimary SEO keyword to naturally include (and variations): "${focusKeyword}".` : ''
  const html = await callGemini(
    WRITER_SYSTEM,
    `Write a complete blog post of roughly ${wordCount} words about:\n"${topic}"${kw}\n\nTarget audience and brand context:\n${BRAND_CONTEXT}\n\nStructure: hook intro, 4-6 substantive <h2> sections (some with lists), a practical "bottom line" close. Output ONLY the HTML.`,
  )
  return stripFence(html)
}

export async function generateOutline(topic: string): Promise<string[]> {
  const text = await callGemini(
    WRITER_SYSTEM,
    `Create a blog post outline for the topic "${topic}" for The Edge Agent audience.\nReturn ONLY a JSON array of strings — each string one H2 heading (6-8 headings).`,
    600,
  )
  return extractJson<string[]>(text)
}

export async function rewriteSelection(selection: string, instruction: string): Promise<string> {
  const html = await callGemini(
    WRITER_SYSTEM,
    `Rewrite the following HTML fragment per this instruction: "${instruction}"\n\nFragment:\n${selection}\n\nOutput ONLY rewritten HTML.`,
    2048,
  )
  return stripFence(html)
}

export async function optimizeForSeo(html: string, keyword: string): Promise<string> {
  const out = await callGemini(
    WRITER_SYSTEM,
    `Optimize this article HTML for the focus keyword "${keyword}" while keeping meaning, tone and length similar. Ensure the keyword appears naturally in the first paragraph, at least two <h2>s and spread through the body. Do not keyword-stuff.\n\nHTML:\n${html.slice(0, 12000)}\n\nOutput ONLY optimized HTML.`,
  )
  return stripFence(out)
}

export async function generateExcerpt(title: string, html: string): Promise<string> {
  const out = await callGemini(
    `You write meta copy for ${BRAND_CONTEXT}. Plain text only.`,
    `Write ONE compelling excerpt (max 200 characters) for a blog post titled "${title}". Content preview:\n${html.replace(/<[^>]*>/g, ' ').slice(0, 2000)}\n\nReturn only the excerpt text, nothing else.`,
    200,
  )
  return out.replace(/^["']|["']$/g, '')
}

export type MetaTags = { metaTitle: string; metaDescription: string; tags: string[] }

export async function generateMetaTags(title: string, html: string): Promise<MetaTags> {
  const out = await callGemini(
    `You are an SEO specialist for ${BRAND_CONTEXT}.`,
    `For the blog post titled "${title}", generate SEO metadata.\nContent preview:\n${html.replace(/<[^>]*>/g, ' ').slice(0, 2500)}\n\nReturn ONLY JSON: {"metaTitle": "<=60 chars", "metaDescription": "140-158 chars", "tags": ["3-5 tags"]}`,
    400,
  )
  const parsed = extractJson<MetaTags>(out)
  return {
    metaTitle: String(parsed.metaTitle ?? title).slice(0, 70),
    metaDescription: String(parsed.metaDescription ?? '').slice(0, 165),
    tags: Array.isArray(parsed.tags) ? parsed.tags.map(String).slice(0, 6) : [],
  }
}

export type KeywordIdea = { keyword: string; intent: 'informational' | 'commercial' | 'transactional' | 'navigational'; difficulty: 'low' | 'medium' | 'high'; angle: string }

export async function researchKeywords(seed: string): Promise<KeywordIdea[]> {
  const out = await callGemini(
    `You are an SEO strategist for ${BRAND_CONTEXT}. Use your knowledge of search behaviour in AI/automation/software-agency topics.`,
    `Seed keyword or topic: "${seed}"\nGenerate 10 related keywords The Edge Agent could realistically rank for.\nReturn ONLY JSON array: [{"keyword":"...","intent":"informational|commercial|transactional|navigational","difficulty":"low|medium|high","angle":"one-sentence content angle"}]`,
    900,
  )
  return extractJson<KeywordIdea[]>(out)
}

export type TrendTopic = { title: string; summary: string; relevance: number; headline: string }

export async function getTrendingTopics(niches: string[]): Promise<TrendTopic[]> {
  const out = await callGemini(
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

// ---------- SEO analyzer (client-side heuristics) ----------

export type SeoCheck = { id: string; label: string; ok: boolean; detail: string; weight: number }
export type SeoReport = { score: number; checks: SeoCheck[]; wordCount: number; readingTime: string }

export function analyzeSeo(input: {
  title: string
  slug: string
  metaTitle?: string
  metaDescription?: string
  focusKeyword?: string
  html: string
}): SeoReport {
  const checks: SeoCheck[] = []
  const { title, slug, metaTitle, metaDescription, focusKeyword, html } = input
  const kw = (focusKeyword ?? '').toLowerCase().trim()
  const plainText = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const lower = plainText.toLowerCase()
  const words = plainText.split(' ').filter(Boolean)

  const push = (id: string, label: string, ok: boolean, detail: string, weight = 10) =>
    checks.push({ id, label, ok, detail, weight })

  push('meta-title', 'SEO title length', !!metaTitle && metaTitle.length >= 30 && metaTitle.length <= 65,
    metaTitle ? `${metaTitle.length} chars (ideal 30–65)` : 'Not set', 15)
  push('meta-desc', 'Meta description length', !!metaDescription && metaDescription.length >= 120 && metaDescription.length <= 160,
    metaDescription ? `${metaDescription.length} chars (ideal 120–160)` : 'Not set', 15)
  push('slug', 'URL slug set', slug.length > 3 && /^[\w-]+$/.test(slug), slug || 'Empty')

  if (kw) {
    push('kw-title', 'Keyword in title', title.toLowerCase().includes(kw),
      title.toLowerCase().includes(kw) ? `"${focusKeyword}" found in title` : `"${focusKeyword}" not in title`, 15)
    const firstPara = (plainText.split('.').slice(0, 2).join('.') || '').toLowerCase()
    push('kw-intro', 'Keyword in introduction', firstPara.includes(kw),
      firstPara.includes(kw) ? 'Found in opening paragraph' : 'Add it to the first paragraph or two', 10)
    const h2s = Array.from(html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi)).map((m) => m[1].replace(/<[^>]*>/g, '').toLowerCase())
    const kwH2 = h2s.filter((h) => h.includes(kw)).length
    push('kw-h2', 'Keyword in subheadings', kwH2 >= 1, kwH2 >= 1 ? `${kwH2} heading(s) contain it` : 'Include it in at least one H2', 10)
    const density = words.length > 0 ? ((lower.split(kw).length - 1) * kw.split(' ').length) / words.length * 100 : 0
    push('kw-density', 'Keyword density', density >= 0.4 && density <= 3,
      `${density.toFixed(1)}% (ideal 0.4–3%)`, 5)
  } else {
    push('kw-title', 'Focus keyword set', false, 'No focus keyword chosen', 25)
  }

  push('length', 'Content length', words.length >= 600,
    `${words.length} words (aim for 600+)`, 10)
  const links = (html.match(/<a\s/gi) ?? []).length
  push('links', 'Contains links', links >= 1, `${links} link(s) — add internal/external references`, 5)
  const imgs = (html.match(/<img\s/gi) ?? []).length
  push('images', 'Visual media present', imgs <= 99, imgs > 0 ? `${imgs} image(s)` : 'No images — consider adding one')

  const totalWeight = checks.reduce((s, c) => s + c.weight, 0)
  const earned = checks.reduce((s, c) => s + (c.ok ? c.weight : 0), 0)
  const minutes = Math.max(1, Math.round(words.length / 200))
  return {
    score: totalWeight === 0 ? 0 : Math.round((earned / totalWeight) * 100),
    checks,
    wordCount: words.length,
    readingTime: `${minutes} min read`,
  }
}
