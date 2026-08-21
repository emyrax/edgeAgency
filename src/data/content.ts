export const NAV_LINKS = [
  { label: 'Product', href: '#platform' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Developers', href: '#developers' },
  { label: 'Resources', href: '#resources' },
]

export const HERO_MODULES = [
  'Onboarding',
  'Access',
  'Approvals',
  'Provisioning',
  'IT Ops',
  'Security',
]

export const METRICS = [
  { value: 90, suffix: '%', label: 'Automation coverage', note: 'of routine ops run by agents' },
  { value: 10, suffix: 'h', label: 'Saved per week', note: 'per ops engineer, on average' },
  { value: 5, suffix: 'm', label: 'Avg. approval time', note: 'down from 3+ days' },
  { value: 2, suffix: 'x', label: 'Onboarding speed', note: 'new hires prod-ready day one' },
]

export type Chapter = {
  n: string
  kicker: string
  title: string
  blurb: string
  stat: number
  statSuffix: string
  accent: string
  visual?: 'ticker' | 'pipeline' | 'agents' | 'flow' | 'proof'
}

export const CHAPTERS: Chapter[] = [
  {
    n: '01',
    kicker: 'The problem',
    title: 'Startups scale. Ops doesn\u2019t.',
    blurb:
      'Every sprint ships a new tool, a new role, a new approval chain. The ops team is asked to move at the speed of code — with a headcount that never grows.',
    stat: 40,
    statSuffix: '%',
    accent: '#58697c',
  },
  {
    n: '02',
    kicker: 'Day one chaos',
    title: 'Onboarding eats your edge.',
    blurb:
      'A new hire touches nine systems in their first week. Someone has to create the accounts, copy the docs, chase the approvals — before they get the laptop.',
    stat: 9,
    statSuffix: ' tools',
    accent: '#2f4d77',
  },
  {
    n: '03',
    kicker: 'The ticket pile',
    title: 'Access requests pile up.',
    blurb:
      'Provisioning is a queue, not a workflow. Requests accumulate faster than engineers can triage them, and the squeakiest wheel gets served first.',
    stat: 1200,
    statSuffix: '+ /mo',
    accent: '#2f62a1',
    visual: 'ticker',
  },
  {
    n: '04',
    kicker: 'The bottleneck',
    title: 'Approvals stall velocity.',
    blurb:
      'A tiny change waits on a manager, then a security review, then a ticket that nobody owns. Velocity doesn\u2019t just slow — it stops.',
    stat: 48,
    statSuffix: 'h median',
    accent: '#618eaf',
    visual: 'pipeline',
  },
  {
    n: '05',
    kicker: 'Shadow ops',
    title: 'You can\u2019t fix what you can\u2019t see.',
    blurb:
      'Every team runs its own scripts, shared drives and rogue dashboards. Access sprawl and ghost accounts multiply — and nobody holds the map.',
    stat: 37,
    statSuffix: '%',
    accent: '#58697c',
  },
  {
    n: '06',
    kicker: 'The turn',
    title: 'Automate it — agents, not headcount.',
    blurb:
      'You don\u2019t need a bigger ops team. You need autonomous agents that reason over your policies and execute the work an ops team would do.',
    stat: 92,
    statSuffix: '%',
    accent: '#9bd6eb',
    visual: 'agents',
  },
  {
    n: '07',
    kicker: 'The engine',
    title: 'Trigger \u2192 agents \u2192 decide \u2192 act.',
    blurb:
      'One workflow engine routes every request through policy-aware agents that decide and execute — around the clock, with no ticket queue in between.',
    stat: 24,
    statSuffix: '/7',
    accent: '#618eaf',
    visual: 'flow',
  },
  {
    n: '08',
    kicker: 'The solution',
    title: 'IT, HR & workflows on autopilot.',
    blurb:
      'Onboarding, access, approvals, provisioning and routine IT ops — a single agent layer that runs them end-to-end, policy-safe and audit-ready.',
    stat: 0,
    statSuffix: ' ops overhead',
    accent: '#618eaf',
  },
  {
    n: '09',
    kicker: 'Compliance by design',
    title: 'Policy-safe, audit-ready.',
    blurb:
      'Every agent action lands in an immutable audit trail. Policies are code, approvals are logged, and security reviews read themselves.',
    stat: 100,
    statSuffix: '%',
    accent: '#2f4d77',
  },
  {
    n: '10',
    kicker: 'Proof',
    title: 'Shipped through our AI-native design-to-build.',
    blurb:
      '680+ projects delivered with product storytelling, integration ecosystems, security signals and live demo flows baked in from day one.',
    stat: 680,
    statSuffix: '+ projects',
    accent: '#2f62a1',
    visual: 'proof',
  },
  {
    n: '11',
    kicker: 'Your close',
    title: 'Your ops edge begins here.',
    blurb:
      'Hand us the messiest workflow you have. We\u2019ll map it, automate it, and hand back the hours — in a demo that tells the whole story.',
    stat: 1,
    statSuffix: ' demo',
    accent: '#9bd6eb',
  },
]

export const TRUST_BRANDS = ['GitHub', 'Notion', 'AWS', 'Slack', 'Jira', 'ServiceNow', 'Grafana', 'Okta', 'Linear', 'Vercel']

export const INTEGRATIONS = [
  { name: 'ServiceNow', icon: 'snowflake' },
  { name: 'Jira', icon: 'grid' },
  { name: 'Slack', icon: 'hash' },
  { name: 'AWS', icon: 'cloud' },
  { name: 'Okta', icon: 'lock' },
  { name: 'Notion', icon: 'doc' },
  { name: 'GitHub', icon: 'git' },
  { name: 'Grafana', icon: 'gauge' },
  { name: 'Workday', icon: 'calendar' },
  { name: 'Google Workspace', icon: 'g' },
  { name: 'Vercel', icon: 'triangle' },
  { name: 'Datadog', icon: 'chart' },
]

export const BENTO = [
  {
    title: 'Onboarding',
    legacy: 'A spreadsheet, a wiki, and a human chasing 9 tools.',
    edge: 'One command spins up accounts, docs, channels and access.',
    glyph: 'idcard',
  },
  {
    title: 'Access Requests',
    legacy: 'A queue that grows faster than it drains.',
    edge: 'Policy-aware agents approve and provision in minutes.',
    glyph: 'key',
  },
  {
    title: 'Approvals',
    legacy: 'A 48-hour bottleneck owned by nobody.',
    edge: 'Auto-routed approvals with full audit trail.',
    glyph: 'badgecheck',
  },
  {
    title: 'IT Operations',
    legacy: 'Tickets, pings and shoulder-taps all day.',
    edge: 'Routine ops run themselves. You watch the feed.',
    glyph: 'server',
  },
]

export const SECURITY_STATS = [
  { value: 99.9, decimals: 1, suffix: '%', label: 'Uptime', note: 'agent plane' },
  { value: 256, decimals: 0, suffix: '-bit', label: 'AES', note: 'at-rest encryption' },
  { value: 24, decimals: 0, suffix: '/7', label: 'Audit', note: 'traceable actions' },
]

export const FOOTER_LINKS = [
  { title: 'Platform', links: ['Automations', 'Access Control', 'Approvals', 'Provisioning', 'Integrations'] },
  { title: 'Agency', links: ['Work', 'Method', 'Design-to-build', 'Case Studies', 'Careers'] },
  { title: 'Resources', links: ['Docs', 'API Reference', 'Changelog', 'Status', 'Contact'] },
]