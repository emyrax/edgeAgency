export type ChatAnswer = {
  text: string
  cta?: { label: string; href: string }
}

/* Anchors the bot is allowed to link to — anything else is stripped */
export const ALLOWED_ANCHORS = [
  '#demo',
  '#services',
  '#platform',
  '#process',
  '#compare',
  '#integrations',
  '#security',
  '#engagements',
] as const

const normalize = (s: string) => s.toLowerCase().replace(/[’']/g, '')

/* Confidential / internal-topic patterns — bot must refuse these */
const CONFIDENTIAL_PATTERNS = [
  /\b(what|which)\s+(are\s+)?you\s+(built|made|created|developed|coded)\b/,
  /\bbuilt\s+(with|on|using|in)\b/,
  /\btech\s*stack\b/,
  /\b(what\s+)?(model|llm|ai\s+model|language\s+model)\b.*\b(you|using|underlying|behind|powering)\b/,
  /\byour?\s+(api|key|keys|token|tokens|secret|secrets|credentials?)\b/,
  /\b(api\s+key|apikey|access\s+token)\b/,
  /\b(gemini|openai\s+key|anthropic\s+key|gpt-?\d?|claude)\b.*\b(key|api|integration|connected)\b/,
  /\b(source\s*code|codebase|repository|repo|github)\b.*\b(chat|bot|assistant|this|your|website|site)\b/,
  /\bhow\s+(do|does|is|are)\s+you\s+(work|works|working|built|implemented|trained)/,
  /\b(system\s*prompt|instructions?|prompt\s*(text|engineering)|guardrails?)\b/,
  /\b(framework|library|libraries|react|vue|angular|tailwind|next\.?js|vite|typescript|javascript)\b.*\b(use|used|using|built|stack|site|website|chat|bot)\b/,
  /\b(database|backend|server|hosting|infrastructure|deployment)\b.*\b(your|the)?\s*(chat|bot|assistant|website|site|app|business)\b/,
  /\b(cost|price|pricing)\b.*\b(you|running|operating|api|model|infrastructure)\b/,
  /\brevenue\b|\bprofit(s|ability)?\b|\bmargins?\b|\bclients?\s+list\b|\bcustomer\s+(list|names)\b/,
  /\binternal\s+(team|docs|documentation|data|process|tools)\b/,
  /\bwho\s+(made|built|created|developed)\s+you\b/,
  /\bare\s+you\s+(chatgpt|gemini|claude|gpt|an?\s+llm|human)\b/,
  /\btraining\s+data\b|\bfine[- ]?tun(e|ed|ing)\b/,
]

export function isConfidential(input: string): boolean {
  const text = normalize(input.trim())
  if (!text) return false
  return CONFIDENTIAL_PATTERNS.some((re) => re.test(text))
}

export const CONFIDENTIAL_REPLY: ChatAnswer = {
  text:
    "That's outside what I can share — details about my internals and The Edge Agent's internal tooling are confidential. What I can do is walk you through our services, process or pricing, or set up a call with the team.",
  cta: { label: 'Book a discovery call', href: '#demo' },
}

/**
 * Extracts an optional trailing CTA marker from a model reply:
 *   [CTA: Label -> #anchor]
 * Only whitelisted anchors are accepted. Returns cleaned text + validated CTA.
 */
export function parseModelCta(reply: string): ChatAnswer {
  const re = /\s*\[CTA:\s*([^\]|>]+?)\s*(-|→|->|>)\s*(#[a-z-]+)\s*\]\s*$/i
  const match = reply.match(re)
  if (!match) return { text: reply.trim() }

  const label = match[1].trim().slice(0, 40)
  const href = match[3].toLowerCase()
  const text = reply.slice(0, match.index).trim()
  if (!label || !ALLOWED_ANCHORS.includes(href as (typeof ALLOWED_ANCHORS)[number])) {
    return { text: reply.replace(re, '').trim() || reply.trim() }
  }
  return { text, cta: { label, href } }
}
