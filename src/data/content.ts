export const CONTACT_EMAIL = 'miracle@theedgeagent.site'

export const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Platform', href: '/#platform' },
  { label: 'Process', href: '/#process' },
  { label: 'Engagements', href: '/#engagements' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
]

export const FOUNDER = {
  name: 'Ekwueme Miracle',
  alias: 'Emyrax',
  role: 'Founder & CEO, Edge Agency',
  tagline: 'Mechatronics × AI · First-principles builder',
  location: 'Lagos, Nigeria',
  quote:
    'I choose to focus on helping business leaders cut through the noise and uncover where AI truly delivers value.',
  bio: [
    'Ekwueme Miracle — building as Emyrax — is the founder and CEO of Edge Agency. He is a Mechatronics engineer (B.Eng, University of Nigeria, Nsukka), a Microsoft Learn Student Ambassador, a certified AWS AI Practitioner, and a full-stack engineer who spans everything from AI bots and automation to Web2/Web3 platforms, mobile and DevOps.',
    'Before building Edge Agency, he led as Head of Legislative for the Nigerian Universities Engineering Students Association (NUESA 2024/25, UNN Chapter), served as South-East campus lead at Nithub, co-founded ventures like UcartStore and Ibuyunn, and is building yuinx_ai. His teams have advanced through the SEVCP pitch competition (1,000+ submissions) and he is active across the Hult Prize ecosystem and Nigeria\u2019s mechatronics community.',
    'That mix — deep engineering, operating experience, and community leadership — is exactly why Edge Agency can take clients from experimenting with AI to operating with it.',
  ],
  credentials: [
    { label: 'B.Eng Mechatronics, Robotics & Automation', note: 'University of Nigeria, Nsukka' },
    { label: 'Microsoft Learn Student Ambassador', note: 'Microsoft' },
    { label: 'AWS Certified AI Practitioner', note: 'AWS · Udacity Scholars' },
    { label: 'Founder (CEO)', note: 'Edge Agency · MyRaX' },
    { label: 'Head of Legislative', note: 'NUESA 2024/25 · UNN Chapter' },
    { label: 'South-East Campus Lead', note: 'Nithub' },
  ],
  milestones: [
    { period: '2026', title: 'Building Edge Agency', note: 'From experiments to operating with AI — consulting, agents, automation, marketing and custom dev.' },
    { period: '2026', title: 'Advancing in SEVCP Pitch Competition', note: 'Recognised among 1,000+ submissions.' },
    { period: '2024–25', title: 'Head of Legislative, NUESA UNN', note: 'Led the legislative arm of the engineering students association.' },
    { period: '2025', title: 'Co-Founder, Ibuyunn', note: 'Consulting venture at founder level.' },
    { period: '2023', title: 'Started the build journey', note: 'Full-stack Web2/Web3, mobile, DevOps — MyRaX.' },
  ],
  principles: [
    { title: 'First-principles thinking', note: 'Strip every problem down to fundamentals, then rebuild — no cargo-culting AI.' },
    { title: 'Systems over silver bullets', note: 'Compounding, reusable systems beat one-off hacks every time.' },
    { title: 'Engineer into operator', note: 'Build like an engineer, run it like a business owner.' },
    { title: 'Governed by design', note: 'Security, audit trails and human approval gates are part of the build.' },
  ],
  socials: {
    twitter: 'https://x.com/e_myrax',
    twitterHandle: '@e_myrax',
    linkedin: 'https://www.linkedin.com/in/emyrax',
    linkedinHandle: 'in/emyrax',
    github: 'https://github.com/emyrax',
    githubHandle: 'emyrax',
  },
} as const

export const HERO_MODULES = [
  'Consulting',
  'Agents',
  'Automation',
  'Marketing',
  'Custom Dev',
  'Products',
]

export const METRICS = [
  { stat: 'Hours → minutes', label: 'Lead response', note: 'first reply while others queue' },
  { stat: 'Whole workflows', label: 'Run by agents', note: 'end-to-end, not just assisted' },
  { stat: 'Weekly hours back', label: 'Per team', note: 'reclaimed from repetitive work' },
  { stat: 'Compound output', label: 'More velocity', note: 'without added headcount' },
]

export type Chapter = {
  n: string
  kicker: string
  title: string
  blurb: string
  writeup?: string[]
  statLine: string
  statNote: string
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
    statLine: 'Most teams',
    statNote: 'stall between knowing and operating',
    accent: '#64748b',
  },
  {
    n: '02',
    kicker: 'The drag',
    title: 'Repetitive work eats the margin.',
    blurb:
      'Support queues, lead follow-up, document processing, reporting. Manual processes quietly burn the hours your team never gets back.',
    statLine: 'Hours daily',
    statNote: 'burned on repetitive work',
    accent: '#16395f',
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
    statLine: 'Minutes matter',
    statNote: 'buyers reward the first reply',
    accent: '#1d4f8f',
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
    statLine: 'Tool sprawl',
    statNote: 'work hides in the seams',
    accent: '#2b6cb0',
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
    statLine: 'Pilots ≠ prod',
    statNote: 'experimenting is not operating',
    accent: '#64748b',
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
    statLine: 'One team',
    statNote: 'discover through productize',
    accent: '#1e6fa8',
    visual: 'agents',
  },
  {
    n: '07',
    kicker: 'The engine',
    title: 'Agents that reason , then act.',
    blurb:
      'Customer support, sales follow-up, research, internal knowledge assistants. Agents reason over your policies and execute across WhatsApp, web and internal tools.',
    writeup: [
      'Grounded in your docs , no improvised answers.',
      'They execute end-to-end, not just converse.',
      'Escalation rules keep humans in command.',
    ],
    statLine: 'Always on',
    statNote: 'agents reason, then act',
    accent: '#2b6cb0',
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
    statLine: 'Zero re-keying',
    statNote: 'APIs replace copy-paste',
    accent: '#2b6cb0',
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
    statLine: 'Compounding',
    statNote: 'systems, not one-off campaigns',
    accent: '#1d4f8f',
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
    statLine: 'By design',
    statNote: 'governed, audited, safe',
    accent: '#16395f',
  },
  {
    n: '11',
    kicker: 'Your move',
    title: 'Build the AI-native business.',
    blurb:
      'Bring us your most expensive, repetitive process. We\u2019ll map it, automate it and prove the ROI — starting with one discovery call.',
    statLine: 'One call',
    statNote: 'to start',
    accent: '#1e6fa8',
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
  { stat: 'Every action logged', note: 'immutable audit trail' },
  { stat: 'Encrypted end-to-end', note: 'in transit and at rest' },
  { stat: 'Human approval gates', note: 'on high-impact actions' },
]

export const FOOTER_LINKS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Services',
    links: [
      { label: 'AI Consulting', href: '/#services' },
      { label: 'AI Agents', href: '/#services' },
      { label: 'AI Automation', href: '/#services' },
      { label: 'AI Marketing', href: '/#services' },
      { label: 'Custom Development', href: '/#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Process', href: '/#process' },
      { label: 'Engagements', href: '/#engagements' },
      { label: 'Security', href: '/#security' },
      { label: 'Integrations', href: '/#integrations' },
      { label: 'Contact', href: '/#demo' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'What Is an AI Agent?', href: '/blog/what-is-an-ai-agent-and-how-does-it-work' },
      { label: 'AI vs. Traditional Automation', href: '/blog/ai-automation-vs-traditional-automation' },
      { label: 'Support Agent Field Guide', href: '/blog/building-a-custom-ai-agent-for-customer-support' },
      { label: 'Book a Call', href: '/#demo' },
    ],
  },
]
