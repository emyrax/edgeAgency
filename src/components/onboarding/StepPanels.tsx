import {
  BUDGET_CURRENCIES,
  BUDGET_RANGES,
  COMPANY_SIZES,
  DECISION_STAGES,
  GOALS,
  REFERRALS,
  SERVICE_OPTIONS,
  TIMELINES,
  TOOLS,
} from '../../data/onboarding'
import {
  goalLabel,
  planLabel,
  serviceLabels,
  type DraftErrors,
  type OnboardingDraft,
} from '../../lib/onboarding'
import { ChoiceGroup, ChipGroup, ConsentCheckbox, TextArea, TextField } from './Fields'

type StepProps = {
  draft: OnboardingDraft
  errors: DraftErrors
  set: <K extends keyof OnboardingDraft>(key: K, value: OnboardingDraft[K]) => void
  toggle: (key: 'services' | 'tools', value: string) => void
}

const HEADING = 'display-tight text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold text-ink'
const INTRO = 'mt-3 max-w-lg text-[14px] leading-relaxed text-muted'

export function StepCompany({ draft, errors, set }: StepProps) {
  const selectedServices = serviceLabels(draft.services)

  return (
    <div>
      <h1 className={HEADING}>Let&apos;s start with you.</h1>
      <p className={INTRO}>
        Tell us who we&apos;re talking to. This takes about two minutes and helps us make the first call useful.
      </p>

      {draft.plan || selectedServices ? (
        <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-[#2f62a1]/15 bg-[#f3f8fd] px-3.5 py-2.5 text-[11px] text-[#2f62a1]">
          <span className="font-semibold">{draft.plan ? planLabel(draft.plan) : selectedServices}</span>
          <span className="text-[#2f62a1]/55">Starting point selected</span>
        </div>
      ) : null}

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <TextField
          id="name"
          label="Full name"
          value={draft.name}
          onChange={(value) => set('name', value)}
          error={errors.name}
          placeholder="Ada Lovelace"
          autoComplete="name"
        />
        <TextField
          id="email"
          label="Work email"
          type="email"
          value={draft.email}
          onChange={(value) => set('email', value)}
          error={errors.email}
          placeholder="ada@company.com"
          autoComplete="email"
        />
        <TextField
          id="company"
          label="Company"
          value={draft.company}
          onChange={(value) => set('company', value)}
          error={errors.company}
          placeholder="Acme Inc."
          autoComplete="organization"
        />
        <TextField
          id="role"
          label="Your role"
          value={draft.role}
          onChange={(value) => set('role', value)}
          error={errors.role}
          placeholder="Head of Operations"
          autoComplete="organization-title"
        />
      </div>

      <div className="mt-5">
        <ChoiceGroup
          label="Company size"
          options={COMPANY_SIZES.map((size) => ({ value: size, label: size }))}
          value={draft.companySize}
          onChange={(value) => set('companySize', value)}
          error={errors.companySize}
          columns={3}
        />
      </div>

      <div className="mt-5">
        <TextField
          id="website"
          label="Company website"
          type="url"
          value={draft.website}
          onChange={(value) => set('website', value)}
          error={errors.website}
          placeholder="https://company.com"
          autoComplete="url"
          optional
        />
      </div>
    </div>
  )
}

export function StepScope({ draft, errors, set, toggle }: StepProps) {
  return (
    <div>
      <h1 className={HEADING}>What should we build?</h1>
      <p className={INTRO}>
        Pick the capabilities that are relevant. We can narrow it down together — the brief just gives us the shape.
      </p>

      <div className="mt-8">
        <ChipGroup
          label="Services you are interested in"
          options={SERVICE_OPTIONS}
          values={draft.services}
          onToggle={(value) => toggle('services', value)}
          error={errors.services}
          hint="Select one or more."
        />
      </div>

      <div className="mt-7">
        <ChoiceGroup
          label="Primary outcome"
          options={GOALS}
          value={draft.goal}
          onChange={(value) => set('goal', value)}
          error={errors.goal}
        />
      </div>

      <div className="mt-7">
        <ChoiceGroup
          label="When would you like to start?"
          options={TIMELINES.map((timeline) => ({ value: timeline, label: timeline }))}
          value={draft.timeline}
          onChange={(value) => set('timeline', value)}
          error={errors.timeline}
          columns={4}
        />
      </div>

      <div className="mt-7">
        <ChoiceGroup
          label="Budget range"
          options={BUDGET_RANGES.map((range) => ({ value: range, label: range }))}
          value={draft.budgetRange}
          onChange={(value) => set('budgetRange', value)}
          error={errors.budgetRange}
          columns={3}
        />
      </div>

      <div className="mt-5">
        <ChoiceGroup
          label="Currency"
          options={BUDGET_CURRENCIES.map((currency) => ({ value: currency, label: currency }))}
          value={draft.budgetCurrency}
          onChange={(value) => set('budgetCurrency', value)}
          columns={4}
        />
      </div>
    </div>
  )
}

export function StepContext({ draft, errors, set, toggle }: StepProps) {
  return (
    <div>
      <h1 className={HEADING}>What are we working with?</h1>
      <p className={INTRO}>
        A little context on your stack and decision process helps us skip the generic questions on the call.
      </p>

      <div className="mt-8">
        <ChipGroup
          label="Tools in your stack"
          options={TOOLS}
          values={draft.tools}
          onToggle={(value) => toggle('tools', value)}
          hint="Optional — select anything relevant."
        />
      </div>

      <div className="mt-7">
        <ChoiceGroup
          label="Where does the decision stand?"
          options={DECISION_STAGES.map((stage) => ({ value: stage, label: stage }))}
          value={draft.decisionStage}
          onChange={(value) => set('decisionStage', value)}
          error={errors.decisionStage}
        />
      </div>

      <div className="mt-7">
        <ChoiceGroup
          label="How did you find us?"
          options={REFERRALS.map((referral) => ({ value: referral, label: referral }))}
          value={draft.referral}
          onChange={(value) => set('referral', value)}
          columns={3}
        />
      </div>

      <div className="mt-7">
        <TextArea
          id="notes"
          label="What is the workflow or bottleneck?"
          value={draft.notes}
          onChange={(value) => set('notes', value)}
          placeholder="e.g. Inbound leads sit in a shared inbox for hours. We want them qualified, routed and followed up automatically."
          hint="Optional, but specific context makes the first call sharper."
          optional
        />
      </div>
    </div>
  )
}

type StepReviewProps = StepProps & {
  onEdit: (step: number) => void
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <dt className="shrink-0 text-[11px] text-muted">{label}</dt>
      <dd className="text-[12px] font-medium text-ink sm:text-right">{value || 'Not provided'}</dd>
    </div>
  )
}

export function StepReview({ draft, errors, set, onEdit }: StepReviewProps) {
  const sections = [
    {
      title: 'You',
      step: 0,
      rows: [
        ['Name', draft.name],
        ['Email', draft.email],
        ['Company', draft.company],
        ['Role', draft.role],
        ['Company size', draft.companySize],
        ['Website', draft.website],
      ],
    },
    {
      title: 'Scope',
      step: 1,
      rows: [
        ['Services', serviceLabels(draft.services)],
        ['Primary outcome', goalLabel(draft.goal)],
        ['Timeline', draft.timeline],
        ['Budget', draft.budgetRange ? `${draft.budgetRange} ${draft.budgetCurrency}` : ''],
      ],
    },
    {
      title: 'Context',
      step: 2,
      rows: [
        ['Current tools', draft.tools.join(', ')],
        ['Decision stage', draft.decisionStage],
        ['Referral', draft.referral],
        ['Notes', draft.notes],
      ],
    },
  ] as const

  return (
    <div>
      <h1 className={HEADING}>Review your project brief.</h1>
      <p className={INTRO}>
        One last look. We&apos;ll reply within two business days with the next step.
      </p>

      <div className="mt-7 rounded-xl border border-[#2f62a1]/15 bg-[#f3f8fd] px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2f62a1]">Starting point</p>
            <p className="mt-0.5 text-[13px] font-semibold text-ink">
              {draft.plan ? planLabel(draft.plan) : serviceLabels(draft.services) || 'To be confirmed'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEdit(1)}
            className="text-[11px] font-medium text-[#2f62a1] underline underline-offset-2"
          >
            Change
          </button>
        </div>
      </div>

      <div className="mt-6 divide-y divide-black/[0.06]">
        {sections.map((section) => (
          <section key={section.title} className="py-2">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">{section.title}</h2>
              <button
                type="button"
                onClick={() => onEdit(section.step)}
                className="text-[11px] font-medium text-[#2f62a1] underline underline-offset-2"
              >
                Edit
              </button>
            </div>
            <dl className="mt-1 divide-y divide-black/[0.04]">
              {section.rows.map(([label, value]) => (
                <SummaryRow key={label} label={label} value={value} />
              ))}
            </dl>
          </section>
        ))}
      </div>

      <div className="mt-7">
        <ConsentCheckbox
          checked={draft.consent}
          onChange={(checked) => set('consent', checked)}
          error={errors.consent}
        />
      </div>
    </div>
  )
}
