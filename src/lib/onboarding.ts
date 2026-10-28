import { CONTACT_EMAIL } from '../data/content'
import {
  BUDGET_CURRENCIES,
  GOALS,
  PLAN_LABELS,
  SERVICE_OPTIONS,
  TIMELINES,
} from '../data/onboarding'

export type OnboardingDraft = {
  name: string
  email: string
  company: string
  role: string
  companySize: string
  website: string
  services: string[]
  goal: string
  timeline: string
  budgetRange: string
  budgetCurrency: string
  tools: string[]
  decisionStage: string
  referral: string
  notes: string
  plan: string
  consent: boolean
}

export const EMPTY_DRAFT: OnboardingDraft = {
  name: '',
  email: '',
  company: '',
  role: '',
  companySize: '',
  website: '',
  services: [],
  goal: '',
  timeline: '',
  budgetRange: '',
  budgetCurrency: 'USD',
  tools: [],
  decisionStage: '',
  referral: '',
  notes: '',
  plan: '',
  consent: false,
}

const STORAGE_KEY = 'edge-agency-brief-v2'
const EMAIL_RE = /^\S+@\S+\.\S+$/
const URL_RE = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+([/?#][^\s]*)?$/i
const SERVICE_IDS = new Set(SERVICE_OPTIONS.map((option) => option.value))

function asString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

function knownPlan(value: string): string {
  return Object.prototype.hasOwnProperty.call(PLAN_LABELS, value) ? value : ''
}

function knownCurrency(value: string): string {
  return BUDGET_CURRENCIES.includes(value) ? value : 'USD'
}

export function loadDraft(): OnboardingDraft {
  if (typeof window === 'undefined') return { ...EMPTY_DRAFT }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...EMPTY_DRAFT }
    const parsed = JSON.parse(raw) as Partial<OnboardingDraft>
    return {
      ...EMPTY_DRAFT,
      name: asString(parsed.name),
      email: asString(parsed.email),
      company: asString(parsed.company),
      role: asString(parsed.role),
      companySize: asString(parsed.companySize),
      website: asString(parsed.website),
      services: asStringArray(parsed.services).filter((service) => SERVICE_IDS.has(service)),
      goal: asString(parsed.goal),
      timeline: asString(parsed.timeline),
      budgetRange: asString(parsed.budgetRange),
      budgetCurrency: knownCurrency(asString(parsed.budgetCurrency)),
      tools: asStringArray(parsed.tools),
      decisionStage: asString(parsed.decisionStage),
      referral: asString(parsed.referral),
      notes: asString(parsed.notes),
      plan: knownPlan(asString(parsed.plan)),
      consent: parsed.consent === true,
    }
  } catch {
    return { ...EMPTY_DRAFT }
  }
}

export function saveDraft(draft: OnboardingDraft): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
  } catch {
    // Storage can be full or blocked; the form still works in memory.
  }
}

export function clearDraft(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing to do.
  }
}

export type DraftErrors = Partial<Record<keyof OnboardingDraft, string>>

export function validateStep(step: number, draft: OnboardingDraft): DraftErrors {
  const errors: DraftErrors = {}

  if (step === 0) {
    if (draft.name.trim().length < 2) errors.name = 'Please enter your full name.'
    if (!EMAIL_RE.test(draft.email.trim())) errors.email = 'Enter a valid work email.'
    if (draft.company.trim().length < 2) errors.company = 'Please enter your company name.'
    if (draft.role.trim().length < 2) errors.role = 'Please enter your role.'
    if (!draft.companySize) errors.companySize = 'Select your company size.'
    const website = draft.website.trim()
    if (website && !URL_RE.test(website)) errors.website = 'Enter a valid website, or leave it blank.'
  }

  if (step === 1) {
    if (draft.services.length === 0) errors.services = 'Choose at least one service.'
    if (!draft.goal) errors.goal = 'Choose the primary outcome.'
    if (!draft.timeline) errors.timeline = 'Select a timeline.'
    if (!draft.budgetRange) errors.budgetRange = 'Select a budget range.'
  }

  if (step === 2) {
    if (!draft.decisionStage) errors.decisionStage = 'Tell us where the decision stands.'
  }

  if (step === 3 && !draft.consent) {
    errors.consent = 'Please accept the data-use notice.'
  }

  return errors
}

export function validateAll(draft: OnboardingDraft): DraftErrors {
  return {
    ...validateStep(0, draft),
    ...validateStep(1, draft),
    ...validateStep(2, draft),
    ...validateStep(3, draft),
  }
}

export function planLabel(plan: string): string {
  return PLAN_LABELS[plan] ?? 'To be confirmed'
}

export function serviceLabels(services: string[]): string {
  return services
    .map((service) => SERVICE_OPTIONS.find((option) => option.value === service)?.label ?? service)
    .join(', ')
}

export function goalLabel(goal: string): string {
  return GOALS.find((option) => option.value === goal)?.label ?? goal
}

export function timelineLabel(timeline: string): string {
  return TIMELINES.includes(timeline) ? timeline : timeline || 'Not selected'
}

export function buildMailto(draft: OnboardingDraft): string {
  const lines = [
    'NEW PROJECT BRIEF',
    '-----------------',
    `Name: ${draft.name}`,
    `Email: ${draft.email}`,
    `Company: ${draft.company}`,
    `Role: ${draft.role}`,
    `Company size: ${draft.companySize}`,
    `Website: ${draft.website.trim() || 'Not provided'}`,
    '',
    `Services: ${serviceLabels(draft.services) || 'Not provided'}`,
    `Primary outcome: ${goalLabel(draft.goal) || 'Not provided'}`,
    `Timeline: ${timelineLabel(draft.timeline)}`,
    `Budget: ${draft.budgetRange || 'Not provided'} ${draft.budgetCurrency}`,
    '',
    `Current tools: ${draft.tools.join(', ') || 'Not provided'}`,
    `Decision stage: ${draft.decisionStage || 'Not provided'}`,
    `How they found us: ${draft.referral || 'Not provided'}`,
    `Engagement: ${draft.plan ? planLabel(draft.plan) : 'Not selected yet'}`,
    '',
    `Notes: ${draft.notes.trim() || 'None'}`,
  ]

  const subject = `Project brief - ${draft.company || 'New enquiry'}`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}
