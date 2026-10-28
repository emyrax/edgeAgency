export const ONBOARDING_STEPS = [
  { id: 'you', label: 'You', description: 'Who we are talking to' },
  { id: 'scope', label: 'Scope', description: 'What you want to build' },
  { id: 'context', label: 'Context', description: 'Your stack and constraints' },
  { id: 'review', label: 'Review', description: 'Confirm and submit' },
] as const

export const COMPANY_SIZES = ['1-10', '11-50', '51-200', '201-1,000', '1,000+']

export const SERVICE_OPTIONS = [
  { value: 'consulting', label: 'AI consulting' },
  { value: 'agents', label: 'AI agents' },
  { value: 'automation', label: 'AI automation' },
  { value: 'marketing', label: 'AI marketing' },
  { value: 'custom-dev', label: 'Custom AI development' },
  { value: 'onboarding', label: 'Edge Onboarding' },
  { value: 'not-sure', label: 'Not sure yet' },
]

export const GOALS = [
  { value: 'automate-workflow', label: 'Automate a specific workflow' },
  { value: 'launch-agent', label: 'Launch an AI agent' },
  { value: 'build-product', label: 'Build a custom AI product' },
  { value: 'growth', label: 'Improve marketing and lead generation' },
  { value: 'it-onboarding', label: 'Automate IT onboarding' },
  { value: 'strategy', label: 'Get an AI strategy or roadmap' },
  { value: 'not-sure', label: 'Not sure yet' },
]

export const TIMELINES = ['As soon as possible', '1-3 months', '3-6 months', 'Exploring']

export const BUDGET_RANGES = [
  'Under $2k',
  '$2k-$5k',
  '$5k-$15k',
  '$15k-$40k',
  '$40k+',
  'Not sure yet',
]

export const BUDGET_CURRENCIES = ['USD', 'EUR', 'GBP', 'NGN']

export const TOOLS = [
  'Google Workspace',
  'Microsoft 365',
  'Slack',
  'Notion',
  'HubSpot',
  'Salesforce',
  'Shopify',
  'WhatsApp',
  'GitHub',
  'AWS',
  'Supabase',
  'n8n',
  'Zapier',
  'Make',
  'Custom internal tools',
  'Nothing formal yet',
]

export const DECISION_STAGES = [
  'Just exploring',
  'Building a case',
  'Budget approved',
  'Ready to start',
]

export const REFERRALS = [
  'Founder / direct',
  'Referral',
  'LinkedIn',
  'X / Twitter',
  'Google search',
  'Other',
]

export const PLAN_LABELS: Record<string, string> = {
  audit: 'AI Audit',
  pilot: 'Pilot Build',
  retainer: 'Managed Retainer',
}
