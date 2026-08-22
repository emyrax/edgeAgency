export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Platform', href: '#platform' },
  { label: 'Process', href: '#process' },
  { label: 'Engagements', href: '#engagements' },
]

export const HERO_MODULES = [
  'Consulting',
  'Agents',
  'Automation',
  'Marketing',
  'Custom Dev',
  'Products',
]

export const METRICS = [
  { value: 90, suffix: '%', label: 'Routine work automated', note: 'handled by agents end-to-end' },
  { value: 10, suffix: 'h', label: 'Saved per week', note: 'per team on repetitive processes' },
  { value: 5, suffix: 'm', label: 'Lead response time', note: 'down from hours or days' },
  { value: 2, suffix: 'x', label: 'Output velocity', note: 'without added headcount' },
]

export type Chapter = {
  n: string
  kicker: string
  title: string
  blurb: string
  writeup?: string[]
  stat: number
  statSuffix: string
  accent: string
  visual?: 'ticker' | 'pipeline' | 'agents' | 'flow' | 'proof'
}

export const CHAPTERS: Chapter[] = [
  {
    n: '01',
    kicker: 'The problem',
    title: 'AI matters. Adoption stalls.',
    blurb:
      'Most businesses know AI is important. They stall anyway — stuck identifying use cases, wiring AI into real workflows, managing data safely and proving the return.',
    stat: 70,
    statSuffix: '%',
    accent: '#58697c',
  },
  {
    n: '02',
    kicker: 'The drag',
    title: 'Repetitive work eats the margin.',
    blurb:
      'Support queues, lead follow-up, document processing, reporting. Manual processes quietly burn the hours your team never gets back.',
    stat: 40,
    statSuffix: '%',
    accent: '#2f4d77',
  },
  {
    n: '03',
    kicker: 'Slow is expensive',
    title: 'Speed decides who wins.',
    blurb:
      'Customers expect answers in minutes. Slow responses and poor follow-up drain revenue every single day — invisibly, but relentlessly.',
    writeup: [
      'Buyers default to whoever replies first.',
      'Every silent hour quietly taxes retention and renewals.',
      'Response time is a revenue metric now.',
    ],
    stat: 78,
    statSuffix: '%',
    accent: '#2f62a1',
    visual: 'ticker',
  },
  {
    n: '04',
    kicker: 'Fragmentation',
    title: 'Ten tools. Zero flow.',
    blurb:
      'CRMs, spreadsheets, chats and docs that never talk to each other. Work gets lost in the seams between systems — and nobody owns the map.',
    writeup: [
      'Data re-keyed by hand drifts out of sync daily.',
      'Handoffs hide in inboxes, chats and spreadsheets.',
      'Every seam is a place work stalls or disappears.',
    ],
    stat: 12,
    statSuffix: ' tools avg.',
    accent: '#618eaf',
    visual: 'pipeline',
  },
  {
    n: '05',
    kicker: 'The gap',
    title: "Experimenting isn't operating.",
    blurb:
      'Most companies have tried ChatGPT. A few pilots. Nothing productionized. The gap between experimenting with AI and operating with it is where advantage lives.',
    writeup: [
      'Demos dazzle; production demands reliability.',
      'Data readiness sets the ceiling on what AI can touch.',
      'Without governance, cost and risk balloon quietly.',
    ],
    stat: 92,
    statSuffix: '%',
    accent: '#58697c',
  },
  {
    n: '06',
    kicker: 'The turn',
    title: 'One partner. Full lifecycle.',
    blurb:
      'Discover, design, build, deploy, optimize, productize. We take AI out of strategy decks and into live systems that run real business processes.',
    writeup: [
      'Audit before architecture; architecture before agents.',
      'One accountable team from discovery to productization.',
      'Systems compound into reusable assets over time.',
    ],
    stat: 6,
    statSuffix: '-step lifecycle',
    accent: '#9bd6eb',
    visual: 'agents',
  },
  {
    n: '07',
    kicker: 'The engine',
    title: 'Agents that reason — then act.',
    blurb:
      'Customer support, sales follow-up, research, internal knowledge assistants. Agents reason over your policies and execute across WhatsApp, web and internal tools.',
    writeup: [
      'Grounded in your docs — no improvised answers.',
      'They execute end-to-end, not just converse.',
      'Escalation rules keep humans in command.',
    ],
    stat: 24,
    statSuffix: '/7',
    accent: '#618eaf',
    visual: 'flow',
  },
  {
    n: '08',
    kicker: 'The connective tissue',
    title: 'Your tools, finally talking.',
    blurb:
      'CRM updates, document processing, email routing, data synchronization — automation stitches your stack together through APIs and webhooks.',
    writeup: [
      'Documents parsed and structured automatically.',
      'Leads routed across CRM, email and chat instantly.',
      'APIs and webhooks replace copy-paste labor.',
    ],
    stat: 0,
    statSuffix: ' manual handoffs',
    accent: '#618eaf',
  },
  {
    n: '09',
    kicker: 'Growth engine',
    title: 'Marketing that compounds.',
    blurb:
      'AI SEO, content systems and lead generation built as repeatable infrastructure — not one-off campaigns that die when the sprint ends.',
    writeup: [
      'AI SEO wired directly into your pipeline.',
      'One idea becomes a full multi-channel content system.',
      'Personalized outreach without headcount growth.',
    ],
    stat: 3,
    statSuffix: 'x output',
    accent: '#2f62a1',
  },
  {
    n: '10',
    kicker: 'Trust by design',
    title: 'Governed, audited, safe.',
    blurb:
      'Role-based access, immutable audit logs, human approval on high-impact actions and strict data minimization. Security is part of the build — not an afterthought.',
    writeup: [
      'Role-based access on every agent action.',
      'Human approval gates for high-impact steps.',
      'Strict data minimization and retention rules.',
    ],
    stat: 100,
    statSuffix: '%',
    accent: '#2f4d77',
  },
  {
    n: '11',
    kicker: 'Your move',
    title: 'Build the AI-native business.',
    blurb:
      'Bring us your most expensive, repetitive process. We\u2019ll map it, automate it and prove the ROI — starting with one discovery call.',
    stat: 1,
    statSuffix: ' call',
    accent: '#9bd6eb',
    visual: 'proof',
  },
]

export const TRUST_BRANDS = ['OpenAI', 'Anthropic', 'Gemini', 'AWS', 'WhatsApp', 'Slack', 'Supabase', 'HubSpot', 'n8n', 'Zapier']

export const INTEGRATIONS = [
  { name: 'OpenAI', icon: 'sparkles' },
  { name: 'Anthropic', icon: 'sparkle' },
  { name: 'Gemini', icon: 'diamond' },
  { name: 'Supabase', icon: 'bolt' },
  { name: 'AWS', icon: 'cloud' },
  { name: 'Vercel', icon: 'triangle' },
  { name: 'n8n', icon: 'workflow' },
  { name: 'Docker', icon: 'container' },
  { name: 'WhatsApp', icon: 'message' },
  { name: 'Slack', icon: 'hash' },
  { name: 'HubSpot', icon: 'hub' },
  { name: 'Salesforce', icon: 'wave' },
  { name: 'Shopify', icon: 'bag' },
  { name: 'Zapier', icon: 'zap' },
  { name: 'Make', icon: 'gear' },
  { name: 'Google Workspace', icon: 'g' },
  { name: 'Notion', icon: 'doc' },
  { name: 'GitHub', icon: 'git' },
]

export type Service = {
  id: string
  title: string
  tagline: string
  points: string[]
  glyph: 'compass' | 'bot' | 'workflow' | 'megaphone' | 'code' | 'package'
}

export const SERVICES: Service[] = [
  {
    id: 'consulting',
    title: 'AI Consulting',
    tagline: 'From questions to roadmap.',
    points: ['Readiness audits', 'Strategy & roadmaps', 'Workflow analysis', 'Opportunity mapping', 'Team training'],
    glyph: 'compass',
  },
  {
    id: 'agents',
    title: 'AI Agents',
    tagline: 'Autonomous teammates.',
    points: ['Customer-support agents', 'Sales & qualification', 'Research agents', 'Knowledge assistants', 'WhatsApp & web agents'],
    glyph: 'bot',
  },
  {
    id: 'automation',
    title: 'AI Automation',
    tagline: 'Workflows that run themselves.',
    points: ['CRM automation', 'Document processing', 'Lead routing', 'Email automation', 'API & webhook integration'],
    glyph: 'workflow',
  },
  {
    id: 'marketing',
    title: 'AI Marketing',
    tagline: 'Growth as infrastructure.',
    points: ['AI SEO', 'Content systems', 'Lead generation', 'Social media systems', 'Personalization'],
    glyph: 'megaphone',
  },
  {
    id: 'custom-dev',
    title: 'Custom AI Development',
    tagline: 'Software built around your edge.',
    points: ['AI SaaS products', 'Copilots', 'RAG applications', 'Internal AI platforms', 'AI analytics'],
    glyph: 'code',
  },
  {
    id: 'products',
    title: 'Edge Products',
    tagline: 'Proven problems, packaged.',
    points: ['Validated in client work', 'Reusable frameworks', 'Subscription access', 'Continuously improved'],
    glyph: 'package',
  },
]

export const PROCESS_STEPS = [
  { n: '01', title: 'Discover', blurb: 'Audit the business and surface high-value AI opportunities.' },
  { n: '02', title: 'Design', blurb: 'Architect the workflow, system design and implementation plan.' },
  { n: '03', title: 'Build', blurb: 'Develop agents, automations, integrations and software.' },
  { n: '04', title: 'Deploy', blurb: 'Connect everything to your existing tools — safely.' },
  { n: '05', title: 'Optimize', blurb: 'Monitor performance, cost, accuracy and business outcomes.' },
  { n: '06', title: 'Productize', blurb: 'Turn what works into reusable, scalable assets.' },
]

export const INDUSTRIES = [
  { name: 'SMEs', glyph: 'building' },
  { name: 'Startups', glyph: 'rocket' },
  { name: 'E-commerce', glyph: 'cart' },
  { name: 'Real Estate', glyph: 'home' },
  { name: 'Education', glyph: 'cap' },
  { name: 'Professional Services', glyph: 'briefcase' },
  { name: 'Agencies', glyph: 'palette' },
  { name: 'Financial Services', glyph: 'landmark' },
] as const

export type Engagement = {
  name: string
  price: string
  duration: string
  bestFor: string
  features: string[]
  cta: string
  featured?: boolean
}

export const ENGAGEMENTS: Engagement[] = [
  {
    name: 'AI Audit',
    price: 'Fixed scope',
    duration: '1–2 weeks',
    bestFor: 'Teams asking “where do we even start?”',
    features: [
      'Process & tool audit',
      'Opportunity map with ROI estimates',
      'Prioritized automation backlog',
      'Executive-ready findings deck',
    ],
    cta: 'Book an audit',
  },
  {
    name: 'Pilot Build',
    price: 'Scoped project',
    duration: '2–8 weeks',
    bestFor: 'Teams ready to automate one high-value workflow',
    features: [
      'One agent or automation shipped end-to-end',
      'Integrated with your existing stack',
      'Testing & client acceptance',
      'Training & documentation handover',
    ],
    cta: 'Scope a pilot',
    featured: true,
  },
  {
    name: 'Managed Retainer',
    price: 'Monthly subscription',
    duration: 'Ongoing',
    bestFor: 'Teams scaling automation across the business',
    features: [
      'Continuous monitoring & optimization',
      'New workflows shipped monthly',
      'Cost & accuracy guardrails',
      'Priority support channel',
    ],
    cta: 'Talk to us',
  },
]

export const FUNNEL_STEPS = ['Discovery call', 'AI audit', 'Proposal', 'Pilot', 'Implementation', 'Retainer']

export const BENTO = [
  {
    title: 'Customer Support',
    legacy: 'Tickets pile up while customers wait hours for a reply.',
    edge: 'Agents resolve instantly — escalating to humans by policy.',
    glyph: 'idcard',
  },
  {
    title: 'Lead Follow-up',
    legacy: 'Leads cool off waiting for someone to hit send.',
    edge: 'Agents qualify, route and respond within minutes.',
    glyph: 'key',
  },
  {
    title: 'Document Processing',
    legacy: 'Manual re-typing from PDFs, forms and email threads.',
    edge: 'Documents parsed, structured and synced automatically.',
    glyph: 'badgecheck',
  },
  {
    title: 'Marketing Ops',
    legacy: 'Content and campaigns depend on weekly heroics.',
    edge: 'Systems produce, personalize and repurpose at scale.',
    glyph: 'server',
  },
]

export const SECURITY_STATS = [
  { value: 100, decimals: 0, suffix: '%', label: 'Audit coverage', note: 'traceable agent actions' },
  { value: 256, decimals: 0, suffix: '-bit', label: 'AES', note: 'encryption at rest' },
  { value: 24, decimals: 0, suffix: '/7', label: 'Monitoring', note: 'cost & accuracy guardrails' },
]

export const FOOTER_LINKS = [
  { title: 'Services', links: ['AI Consulting', 'AI Agents', 'AI Automation', 'AI Marketing', 'Custom Development'] },
  { title: 'Company', links: ['About', 'Method', 'Process', 'Case Studies', 'Contact'] },
  { title: 'Resources', links: ['Docs', 'Playbooks', 'Changelog', 'Status', 'Book a Call'] },
]
