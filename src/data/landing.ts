export type LandingNavLink = { label: string; href: string }

export const LANDING_NAV: LandingNavLink[] = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'Edge Onboarding', href: '/#edge-onboarding' },
  { label: 'Process', href: '/#process' },
  { label: 'Engagements', href: '/#engagements' },
  { label: 'About', href: '/about' },
]

export const HERO = {
  eyebrow: 'AI-native agency · Founder-led',
  headline: 'Build the',
  headlineAccent: 'AI-native business.',
  description:
    'We find the workflows quietly taxing your team, then design, build and operate AI systems that remove the work — agents, automation, marketing and custom software.',
  primaryCta: 'Start a project',
  secondaryCta: 'Explore Edge Onboarding',
  note: 'Microsoft Learn Student Ambassador · AWS Certified AI Practitioner · Mechatronics engineer',
}

export type SystemNode = {
  label: string
  detail: string
  icon: 'compass' | 'bot' | 'workflow' | 'megaphone' | 'code' | 'package'
  side: 'left' | 'right'
  sx: number
  sy: number
}

export const HERO_NODES: SystemNode[] = [
  { label: 'AI Consulting', detail: 'Find the leverage', icon: 'compass', side: 'left', sx: -48, sy: -24 },
  { label: 'AI Agents', detail: 'Reason, then act', icon: 'bot', side: 'left', sx: -64, sy: 8 },
  { label: 'AI Automation', detail: 'Remove the handoffs', icon: 'workflow', side: 'left', sx: -44, sy: 30 },
  { label: 'AI Marketing', detail: 'Compound the pipeline', icon: 'megaphone', side: 'right', sx: 48, sy: -24 },
  { label: 'Custom AI', detail: 'Build around your edge', icon: 'code', side: 'right', sx: 64, sy: 8 },
  { label: 'Edge Onboarding', detail: 'The packaged IT workflow', icon: 'package', side: 'right', sx: 44, sy: 30 },
]

export type ReferenceWork = {
  id: string
  index: string
  category: string
  title: string
  description: string
  tags: string[]
  kind: 'support' | 'pipeline' | 'onboarding' | 'documents' | 'marketing'
  service: string
}

export const REFERENCE_WORK: ReferenceWork[] = [
  {
    id: 'support-agent',
    index: '01',
    category: 'AI agent',
    title: 'Support that resolves.',
    description:
      'A policy-grounded support agent that answers, routes and escalates with a human approval gate for the moments that matter.',
    tags: ['RAG', 'Approvals', 'WhatsApp'],
    kind: 'support',
    service: 'agents',
  },
  {
    id: 'lead-pipeline',
    index: '02',
    category: 'AI automation',
    title: 'Pipeline that follows up.',
    description:
      'Inbound leads qualified, enriched and routed into CRM and WhatsApp in minutes — with every handoff visible to the team.',
    tags: ['CRM', 'Routing', 'Webhooks'],
    kind: 'pipeline',
    service: 'automation',
  },
  {
    id: 'onboarding-system',
    index: '03',
    category: 'Edge product',
    title: 'Onboarding that provisions.',
    description:
      'Intake, approvals, provisioning and audit trail across Google Workspace, Okta, Slack and GitHub — one governed flow.',
    tags: ['Access', 'Audit', 'Provisioning'],
    kind: 'onboarding',
    service: 'onboarding',
  },
  {
    id: 'document-pipeline',
    index: '04',
    category: 'Custom development',
    title: 'Documents that structure themselves.',
    description:
      'A document pipeline that extracts, structures and syncs records into the systems your team already works in.',
    tags: ['RAG', 'Extraction', 'Sync'],
    kind: 'documents',
    service: 'custom-dev',
  },
  {
    id: 'content-engine',
    index: '05',
    category: 'AI marketing',
    title: 'Marketing that compounds.',
    description:
      'One idea becomes a multi-channel content system, wired into AI SEO, lead capture and a repeatable publishing rhythm.',
    tags: ['AI SEO', 'Content', 'Lead gen'],
    kind: 'marketing',
    service: 'marketing',
  },
]

export type ComparisonRow = {
  label: string
  experimenting: string
  operating: string
}

export const COMPARISON: ComparisonRow[] = [
  {
    label: 'The unit of work',
    experimenting: 'A demo that impressed the room',
    operating: 'A production workflow with an owner',
  },
  {
    label: 'Data',
    experimenting: 'Pasted into a chat window',
    operating: 'Grounded, permissioned and audited',
  },
  {
    label: 'Security',
    experimenting: 'Considered after the pilot',
    operating: 'Designed into the first build',
  },
  {
    label: 'Accountability',
    experimenting: 'An innovation side project',
    operating: 'One team from discovery to operations',
  },
  {
    label: 'The return',
    experimenting: 'Anecdotes and screenshots',
    operating: 'Measured against the workflow it replaced',
  },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Services', href: '/#services' },
      { label: 'Reference work', href: '/#work' },
      { label: 'Edge Onboarding', href: '/#edge-onboarding' },
      { label: 'Process', href: '/#process' },
      { label: 'Engagements', href: '/#engagements' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: 'mailto:miracle@theedgeagent.site' },
      { label: 'Start a project', href: '/get-started' },
    ],
  },
  {
    title: 'Ways to start',
    links: [
      { label: 'AI Audit', href: '/get-started?plan=audit' },
      { label: 'Pilot Build', href: '/get-started?plan=pilot' },
      { label: 'Managed Retainer', href: '/get-started?plan=retainer' },
      { label: 'Edge Onboarding brief', href: '/get-started?service=onboarding' },
    ],
  },
] as const

export const PROOF_WORKFLOWS = [
  'Support agents grounded in policy',
  'Lead routing across CRM and WhatsApp',
  'Document extraction into structured records',
  'IT onboarding with approvals and audit trails',
] as const
