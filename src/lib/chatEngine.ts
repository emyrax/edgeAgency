import { KNOWLEDGE } from '../data/knowledge'

export type ChatAnswer = {
  text: string
  cta?: { label: string; href: string }
}

const GREETING_RE = /^(hi|hii+|hey+|hello|yo|sup|good\s*(morning|afternoon|evening)|howdy)\b/i
const THANKS_RE = /\b(thanks|thank you|thx|appreciate)\b/i

const normalize = (s: string) => s.toLowerCase().replace(/[’']/g, '')

export function answerQuestion(input: string): ChatAnswer {
  const text = normalize(input.trim())

  if (!text) {
    return { text: 'Ask me anything about The Edge Agent — services, process, pricing or security.' }
  }

  if (GREETING_RE.test(text) && text.length < 30) {
    return {
      text:
        "Hello! I'm EDGE AI, The Edge Agent's virtual assistant. Ask me about our services, how we work, pricing models, security — or say \"book a call\" to set up a free discovery session.",
      cta: { label: 'Book a discovery call', href: '#demo' },
    }
  }

  if (THANKS_RE.test(text) && text.length < 25) {
    return { text: 'Anytime. If you want this mapped against your own workflows, a discovery call is the fastest next step.', cta: { label: 'Book a discovery call', href: '#demo' } }
  }

  const tokens = text.split(/[^a-z0-9]+/).filter((t) => t.length > 1)
  let best: { entry: (typeof KNOWLEDGE)[number]; score: number } | null = null

  for (const entry of KNOWLEDGE) {
    let score = 0
    for (const kw of entry.keywords) {
      const k = normalize(kw)
      if (k.includes(' ')) {
        if (text.includes(k)) score += k.length / 3
      } else if (tokens.includes(k)) {
        score += 2
      } else if (text.includes(k)) {
        score += 0.75
      }
    }
    if (!best || score > best.score) best = { entry, score }
  }

  if (best && best.score >= 1.5) {
    return { text: best.entry.answer, cta: best.entry.cta }
  }

  return {
    text:
      "I don't have a confident answer on that one yet — but the team does. A 30-minute discovery call gets you a real answer mapped to your business, no strings attached.",
    cta: { label: 'Book a discovery call', href: '#demo' },
  }
}
