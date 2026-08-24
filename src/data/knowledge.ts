import { ENGAGEMENTS, PROCESS_STEPS, SERVICES } from './content'

export type KnowledgeEntry = {
  id: string
  question: string
  keywords: string[]
  answer: string
  cta?: { label: string; href: string }
}

export const QUICK_QUESTIONS = [
  'What services do you offer?',
  'How much does it cost?',
  'How does your process work?',
  'Book a discovery call',
]

export const KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: 'services',
    question: 'What services do you offer?',
    keywords: ['service', 'services', 'offer', 'what do you do', 'capabilit', 'help with', 'solutions'],
    answer:
      'We cover the full AI lifecycle across six areas: AI Consulting (audits, strategy, roadmaps), AI Agents (support, sales, research agents), AI Automation (CRM, documents, lead routing), AI Marketing (AI SEO, content systems), Custom AI Development (SaaS, copilots, RAG apps) and Edge Products — proven solutions packaged as subscriptions.',
    cta: { label: 'Explore services', href: '#services' },
  },
  {
    id: 'consulting',
    question: 'What does your AI consulting include?',
    keywords: ['consulting', 'consult', 'audit', 'strategy', 'roadmap', 'readiness', 'training', 'workshop'],
    answer:
      'Our AI Consulting takes you from questions to roadmap: readiness audits of your processes and tools, strategy and roadmaps, workflow analysis, opportunity mapping with ROI estimates, and team training. It typically starts with an AI Audit — a 1–2 week fixed-scope engagement that ends with a prioritized automation backlog.',
  },
  {
    id: 'agents',
    question: 'Tell me about your AI agents.',
    keywords: ['agent', 'agents', 'chatbot', 'bot', 'assistant', 'support agent', 'autonomous'],
    answer:
      'We build autonomous teammates: customer-support agents, sales qualification agents, research agents and internal knowledge assistants. They reason over your own policies and documents (grounded — no improvised answers), execute end-to-end rather than just chat, run on WhatsApp, web and internal tools, and escalate to humans by policy.',
  },
  {
    id: 'automation',
    question: 'What can you automate?',
    keywords: ['automat', 'workflow', 'integration', 'crm', 'document', 'email', 'webhook', 'api', 'routing'],
    answer:
      'AI Automation connects your tools so work flows without re-keying: CRM updates, document processing and parsing, lead routing, email automation and API/webhook integrations. Typical wins: support queues resolved instantly, leads answered in minutes instead of hours, and documents structured automatically.',
    cta: { label: 'See the comparison', href: '#compare' },
  },
  {
    id: 'marketing',
    question: 'How does your AI marketing work?',
    keywords: ['marketing', 'seo', 'content', 'lead generation', 'social', 'growth', 'campaign'],
    answer:
      'We treat marketing as compounding infrastructure, not one-off campaigns: AI SEO wired into your pipeline, content systems that turn one idea into multi-channel output, lead generation systems and personalization — all designed to keep producing after the sprint ends.',
  },
  {
    id: 'custom-dev',
    question: 'Do you build custom software?',
    keywords: ['custom', 'development', 'software', 'saas', 'app', 'copilot', 'rag', 'build me', 'product development'],
    answer:
      'Yes — Custom AI Development covers AI SaaS products, copilots, RAG applications, internal AI platforms and AI analytics. We design, build and ship software tailored to your workflows, with the same governed-by-design standards we apply to every deployment.',
  },
  {
    id: 'products',
    question: 'What are Edge Products?',
    keywords: ['edge product', 'products', 'subscription', 'package', 'framework'],
    answer:
      'Edge Products are proven solutions packaged for reuse — frameworks validated in real client work, offered via subscription access and continuously improved. They let you deploy battle-tested automation instead of starting from zero.',
  },
  {
    id: 'process',
    question: 'How does your process work?',
    keywords: ['process', 'how do you work', 'steps', 'method', 'approach', 'lifecycle', 'stages', 'timeline of project'],
    answer: `We run one accountable team through six stages: ${PROCESS_STEPS.map((s) => s.title).join(' → ')}. It starts with auditing your business to surface high-value opportunities, then architecture, build, safe deployment into your existing stack, continuous optimization against cost/accuracy/outcomes, and finally productizing what works into reusable assets.`,
    cta: { label: 'See the process', href: '#process' },
  },
  {
    id: 'pricing',
    question: 'How much does it cost?',
    keywords: ['price', 'pricing', 'cost', 'how much', 'budget', 'expensive', 'rates', 'fee', 'quote', 'charge'],
    answer:
      `Three ways to engage: the AI Audit (fixed scope, 1–2 weeks), a Pilot Build (scoped project, 2–8 weeks — our most popular start) and a Managed Retainer (monthly subscription, ongoing optimization with new workflows shipped monthly). Exact pricing depends on scope — that's precisely what the discovery call sizes for you.`,
    cta: { label: 'Book a discovery call', href: '#demo' },
  },
  {
    id: 'engagement-audit',
    question: 'What is included in the AI Audit?',
    keywords: ['audit engagement', 'where to start', 'begin', 'first step', 'assessment'],
    answer:
      'The AI Audit is a fixed-scope, 1–2 week engagement for teams asking "where do we even start?". You get a process and tool audit, an opportunity map with ROI estimates, a prioritized automation backlog and an executive-ready findings deck.',
  },
  {
    id: 'engagement-pilot',
    question: 'What is a Pilot Build?',
    keywords: ['pilot', 'pilot build', 'proof of concept', 'poc', 'mvp', 'test project'],
    answer:
      'A Pilot Build ships one high-value agent or automation end-to-end in 2–8 weeks: integrated with your existing stack, tested with client acceptance, and handed over with training and documentation. It is the fastest way to prove ROI on a single workflow before scaling.',
  },
  {
    id: 'engagement-retainer',
    question: 'How does the Managed Retainer work?',
    keywords: ['retainer', 'managed', 'ongoing', 'monthly', 'support', 'maintenance', 'long term'],
    answer:
      'The Managed Retainer is an ongoing monthly subscription for teams scaling automation across the business: continuous monitoring and optimization, new workflows shipped monthly, cost and accuracy guardrails, and a priority support channel.',
  },
  {
    id: 'industries',
    question: 'Which industries do you serve?',
    keywords: ['industr', 'vertical', 'who do you work with', 'clients', 'businesses', 'companies', 'sector'],
    answer:
      'We work with SMEs, startups, e-commerce, real estate, education, professional services, agencies and financial services — essentially any business running repetitive workflows, growing support volume or expensive marketing effort.',
  },
  {
    id: 'security',
    question: 'How do you handle security and governance?',
    keywords: ['security', 'safe', 'governance', 'compliance', 'privacy', 'data', 'gdpr', 'risk', 'audit log', 'control'],
    answer:
      'Security is part of the build, not an afterthought: role-based access on every agent action, immutable audit logs, human approval gates for high-impact steps, strict data minimization and retention rules, and encryption in transit and at rest.',
    cta: { label: 'Security details', href: '#security' },
  },
  {
    id: 'integrations',
    question: 'What tools do you integrate with?',
    keywords: ['integrat', 'tool', 'stack', 'hubspot', 'salesforce', 'slack', 'whatsapp', 'zapier', 'notion', 'shopify', 'openai', 'aws', 'supabase', 'n8n'],
    answer:
      'We integrate with your existing stack rather than replacing it — OpenAI, Anthropic, Gemini, AWS, Supabase, Vercel, n8n, Docker, WhatsApp, Slack, HubSpot, Salesforce, Shopify, Zapier, Make, Google Workspace, Notion and GitHub, among others. If it has an API, we can wire it in.',
    cta: { label: 'All integrations', href: '#integrations' },
  },
  {
    id: 'speed',
    question: 'How fast can we see results?',
    keywords: ['fast', 'results', 'roi', 'quick', 'how long', 'when will', 'time to value', 'weeks'],
    answer:
      'Audits deliver findings in 1–2 weeks. A Pilot Build puts a working agent or automation into production in 2–8 weeks. Clients typically see response times drop from hours to minutes and whole workflows running autonomously within the first pilot cycle.',
  },
  {
    id: 'difference',
    question: 'What makes The Edge Agent different?',
    keywords: ['different', 'why you', 'unique', 'advantage', 'competitor', 'alternative', 'better than'],
    answer:
      'Most agencies stop at slide decks. We take AI out of strategy decks and into live systems: one accountable team from discovery to productization, agents grounded in your docs that execute end-to-end, governance built in from day one, and systems that compound into reusable assets over time.',
  },
  {
    id: 'no-experience',
    question: 'Do we need AI experience to work with you?',
    keywords: ['experience', 'technical', 'beginner', 'new to ai', 'non technical', 'dont know', 'no idea', 'start from scratch'],
    answer:
      'No. Many clients arrive having only tried ChatGPT. We meet you where you are — the discovery call and optional AI Audit translate your business problems into an AI roadmap, and we handle architecture, build, deployment and training.',
  },
  {
    id: 'booking',
    question: 'Book a discovery call',
    keywords: ['book', 'booking', 'call', 'discovery', 'schedule', 'meeting', 'talk to', 'contact', 'demo', 'consultation', 'human', 'email'],
    answer:
      'The fastest path is a free 30-minute discovery call: bring your costliest process, leave with a mapped AI opportunity and ROI plan — no slideware, no sales script. Scroll down to the booking form and tell us what you need; we reply within one business day.',
    cta: { label: 'Book a discovery call', href: '#demo' },
  },
  {
    id: 'about',
    question: 'Who is The Edge Agent?',
    keywords: ['about', 'who are you', 'company', 'team', 'the edge agent', 'edge agency'],
    answer:
      'The Edge Agent is an AI-native agency taking businesses from experimenting with AI to operating with it — consulting, agents, automation, marketing and custom development, end to end, delivered by one accountable senior team.',
  },
]
