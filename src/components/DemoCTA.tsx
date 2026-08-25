import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ExternalLink,
  MessageCircle,
  Radar,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { CONTACT_EMAIL, FUNNEL_STEPS, INDUSTRIES, ENGAGEMENTS, SERVICES } from '../data/content'

const COMPANY_SIZES = ['1–10', '11–50', '51–200', '201–1000', '1000+']
const BUDGETS = ['Under $5k', '$5k – $15k', '$15k – $50k', '$50k+', 'To be discussed']
const TIMELINES = ['ASAP', '1–3 months', '3–6 months', 'Just exploring']
const TIME_WINDOWS = ['Morning (9am – 12pm)', 'Afternoon (12pm – 5pm)', 'Evening (5pm – 8pm)']
const REFERRALS = ['Google search', 'LinkedIn', 'Twitter / X', 'Word of mouth', 'Event / community', 'Other']
const CHANNELS = ['Email', 'Phone', 'WhatsApp'] as const
const SERVICE_NAMES = SERVICES.map((s) => s.title)
const ENGAGEMENT_NAMES = [...ENGAGEMENTS.map((e) => e.name), 'Not sure yet']
const INDUSTRY_NAMES = INDUSTRIES.map((i) => i.name)

type BookingForm = {
  name: string
  email: string
  phone: string
  company: string
  website: string
  companySize: string
  industry: string
  services: string[]
  engagement: string
  budget: string
  timeline: string
  challenge: string
  tools: string
  preferredDate: string
  preferredTime: string
  contactChannel: (typeof CHANNELS)[number]
  referral: string
  consent: boolean
}

const EMPTY_FORM: BookingForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  website: '',
  companySize: '',
  industry: '',
  services: [],
  engagement: '',
  budget: '',
  timeline: '',
  challenge: '',
  tools: '',
  preferredDate: '',
  preferredTime: '',
  contactChannel: 'Email',
  referral: '',
  consent: false,
}

const EMAIL_RE = /^\S+@\S+\.\S+$/
const PHONE_RE = /^[+\d][\d\s\-()]{6,}$/

function validate(form: BookingForm): Partial<Record<keyof BookingForm, string>> {
  const errors: Partial<Record<keyof BookingForm, string>> = {}
  if (!form.name.trim()) errors.name = 'Please tell us your name.'
  if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Enter a valid work email.'
  if (form.phone.trim() && !PHONE_RE.test(form.phone.trim())) errors.phone = 'Enter a valid phone number.'
  if (!form.company.trim()) errors.company = 'Company name is required.'
  if (form.website.trim() && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/.test(form.website.trim()))
    errors.website = 'Enter a valid URL (e.g. acme.com).'
  if (!form.companySize) errors.companySize = 'Select your team size.'
  if (!form.industry) errors.industry = 'Select an industry.'
  if (form.services.length === 0) errors.services = 'Pick at least one service.'
  if (!form.engagement) errors.engagement = 'Choose how you would like to start.'
  if (!form.budget) errors.budget = 'Select a budget range.'
  if (!form.timeline) errors.timeline = 'Select a timeline.'
  if (form.challenge.trim().length < 15) errors.challenge = 'Give us a sentence or two (15+ characters).'
  if (!form.preferredDate) errors.preferredDate = 'Pick a preferred day.'
  if (!form.preferredTime) errors.preferredTime = 'Pick a time window.'
  if (!form.consent) errors.consent = 'Please accept the data-use notice.'
  return errors
}

const inputCls =
  'w-full rounded-xl border border-frost/15 bg-white/75 px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors duration-200 hover:border-frost/25 focus:border-frost/45 focus:bg-white focus:outline-none'
const inputErrorCls = 'border-rose-400/70 bg-rose-50/60 focus:border-rose-500'
const labelCls = 'mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted'

function Field({
  id,
  label,
  required,
  error,
  className = '',
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelCls}>
        {label} {!required && <span className="normal-case tracking-normal opacity-60">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function DemoCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState<BookingForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof BookingForm, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showForm, setShowForm] = useState(false)

  useGSAP(
    () => {
      const panel = panelRef.current
      const glow = glowRef.current
      if (!panel) return
      gsap.fromTo(
        panel,
        { rotation: -2, scale: 0.96, opacity: 0.4, y: 60 },
        {
          rotation: 0,
          scale: 1,
          opacity: 1,
          y: 0,
          ease: 'power3.out',
          scrollTrigger: { trigger: panel, start: 'top 85%', once: true },
        },
      )
      if (glow) {
        gsap.fromTo(
          glow,
          { opacity: 0.35 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top 85%', end: 'bottom 60%', scrub: 1 },
          },
        )
      }
    },
    { scope: sectionRef },
  )

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], [])

  const set = <K extends keyof BookingForm>(key: K, value: BookingForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => {
      if (!e[key]) return e
      const next = { ...e }
      delete next[key]
      return next
    })
  }

  const toggleService = (service: string) => {
    set('services', form.services.includes(service) ? form.services.filter((s) => s !== service) : [...form.services, service])
  }

  const buildMailto = (f: BookingForm) => {
    const lines = [
      'NEW DISCOVERY CALL REQUEST',
      '────────────────────────────',
      `Name: ${f.name}`,
      `Work email: ${f.email}`,
      f.phone && `Phone: ${f.phone}`,
      `Company: ${f.company}`,
      f.website && `Website: ${f.website}`,
      `Company size: ${f.companySize}`,
      `Industry: ${f.industry}`,
      `Services interested in: ${f.services.join(', ')}`,
      `Preferred engagement: ${f.engagement}`,
      `Budget range: ${f.budget}`,
      `Timeline: ${f.timeline}`,
      `Preferred call day: ${f.preferredDate}`,
      `Preferred time window: ${f.preferredTime}`,
      `Preferred contact channel: ${f.contactChannel}`,
      f.referral && `Heard about us via: ${f.referral}`,
      f.tools && `Current stack: ${f.tools}`,
      '',
      'Costliest process / primary challenge:',
      f.challenge,
    ].filter(Boolean)
    const subject = `Discovery Call Request — ${f.company}`
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      document.querySelector('#demo [aria-invalid="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    window.location.href = buildMailto(form)
    setSubmitted(true)
  }

  const reset = () => {
    setForm(EMPTY_FORM)
    setErrors({})
    setSubmitted(false)
    setShowForm(false)
  }

  const err = (key: keyof BookingForm) => errors[key]

  return (
    <section ref={sectionRef} id="demo" className="relative overflow-hidden bg-base/60 py-24 backdrop-blur-[2px]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative" style={{ perspective: 1400 }}>
          <div
            ref={glowRef}
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-primary/50 via-mid/40 to-frost/30 blur-2xl"
          />

          <div className="glass relative overflow-hidden rounded-[2rem]" style={{ transformStyle: 'preserve-3d' }}>
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-primary/25 blur-[110px]" />

            <div className="relative grid gap-8 p-5 sm:gap-10 sm:p-6 md:p-10 lg:grid-cols-[minmax(0,0.85fr),minmax(0,1.15fr)] lg:gap-14 lg:p-14">
              {/* LEFT — pitch */}
              <div>
                <Reveal>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                    <Radar size={14} className="animate-flow" />
                    Your move
                  </span>
                  <h2 className="mt-5 text-4xl font-extrabold uppercase leading-[1.02] text-ink sm:text-5xl">
                    Book your <span className="text-frost text-glow">discovery call</span>
                  </h2>
                  <p className="mt-5 leading-relaxed text-muted">
                    A focused 30-minute session. Bring the workflow that costs you the most — we&rsquo;ll map the AI
                    opportunity, size the ROI and hand you the plan.
                  </p>
                </Reveal>

                <Reveal delay={0.08}>
                  <ul className="mt-8 space-y-3.5">
                    {[
                      'Zero obligation — leave with a plan either way',
                      'Senior team on the call, never a junior script',
                      'Live workflow mapping tailored to your stack',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-frost" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.14}>
                  <div className="mt-8 border-t border-frost/10 pt-8">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">
                      What happens after
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
                      {FUNNEL_STEPS.map((step, i) => (
                        <span key={step} className="flex items-center gap-2">
                          <span
                            className={`rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider ${
                              i === 0 ? 'border-frost/40 bg-primary/25 text-frost' : 'border-frost/15 text-muted'
                            }`}
                          >
                            {step}
                          </span>
                          {i < FUNNEL_STEPS.length - 1 && <span className="text-frost/40">→</span>}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.2}>
                  <p className="mt-8 flex items-center gap-2 text-xs text-muted">
                    <CalendarClock size={13} className="shrink-0 text-frost" />
                    No slideware. No sales script. Working systems only.
                  </p>
                </Reveal>
              </div>

              {/* RIGHT — CTA / booking form */}
              <div ref={panelRef} className="panel relative rounded-[1.75rem] p-5 shadow-chip sm:p-8">
                {!showForm && !submitted ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center sm:py-12">
                    <span className="pulse-ring inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-frost">
                      <Sparkles size={28} />
                    </span>
                    <h3 className="mt-6 text-2xl font-extrabold uppercase text-ink">Ready to start?</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                      Book a free 30-minute discovery call. We&rsquo;ll map your AI opportunity and hand you a plan — no strings attached.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowForm(true)}
                      className="btn-glow group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:scale-105"
                    >
                      Book a Discovery Call
                      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                    <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                      <CalendarClock size={13} className="shrink-0 text-frost" />
                      30 min · free · no slideware
                    </p>
                  </div>
                ) : submitted ? (
                  <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                    <span className="pulse-ring inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-frost">
                      <CheckCircle2 size={32} />
                    </span>
                    <h3 className="mt-6 text-2xl font-extrabold uppercase text-ink">Request ready</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                      Your email app should have opened with everything pre-filled — just hit send. We typically reply
                      within one business day with proposed slots.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <a href={buildMailto(form)} className="btn-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 py-3 text-sm font-bold text-white transition-transform duration-300 hover:scale-[1.03]">
                        Didn&rsquo;t open? Retry <ExternalLink size={14} />
                      </a>
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-frost/25 px-6 py-3 text-sm font-semibold text-frost transition-colors duration-300 hover:bg-frost/10"
                      >
                        New request <RotateCcw size={14} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-frost"
                      >
                        <ChevronLeft size={13} />
                        Back
                      </button>
                      <span className="rounded-full border border-frost/20 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-frost">
                        30 min · free
                      </span>
                    </div>

                    <fieldset className="mt-6">
                      <legend className={labelCls}>01 · About you</legend>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field id="bk-name" label="Full name" required error={err('name')}>
                          <input
                            id="bk-name"
                            type="text"
                            autoComplete="name"
                            value={form.name}
                            onChange={(e) => set('name', e.target.value)}
                            aria-invalid={!!err('name')}
                            aria-describedby={err('name') ? 'bk-name-error' : undefined}
                            placeholder="Ada Lovelace"
                            className={`${inputCls} ${err('name') ? inputErrorCls : ''}`}
                          />
                        </Field>
                        <Field id="bk-email" label="Work email" required error={err('email')}>
                          <input
                            id="bk-email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={(e) => set('email', e.target.value)}
                            aria-invalid={!!err('email')}
                            aria-describedby={err('email') ? 'bk-email-error' : undefined}
                            placeholder="you@company.com"
                            className={`${inputCls} ${err('email') ? inputErrorCls : ''}`}
                          />
                        </Field>
                        <Field id="bk-phone" label="Phone / WhatsApp" error={err('phone')}>
                          <input
                            id="bk-phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={(e) => set('phone', e.target.value)}
                            aria-invalid={!!err('phone')}
                            aria-describedby={err('phone') ? 'bk-phone-error' : undefined}
                            placeholder="+1 555 000 1234"
                            className={`${inputCls} ${err('phone') ? inputErrorCls : ''}`}
                          />
                        </Field>
                        <Field id="bk-company" label="Company name" required error={err('company')}>
                          <input
                            id="bk-company"
                            type="text"
                            autoComplete="organization"
                            value={form.company}
                            onChange={(e) => set('company', e.target.value)}
                            aria-invalid={!!err('company')}
                            aria-describedby={err('company') ? 'bk-company-error' : undefined}
                            placeholder="Acme Inc."
                            className={`${inputCls} ${err('company') ? inputErrorCls : ''}`}
                          />
                        </Field>
                        <Field id="bk-website" label="Company website" error={err('website')} className="sm:col-span-2">
                          <input
                            id="bk-website"
                            type="url"
                            autoComplete="url"
                            value={form.website}
                            onChange={(e) => set('website', e.target.value)}
                            aria-invalid={!!err('website')}
                            aria-describedby={err('website') ? 'bk-website-error' : undefined}
                            placeholder="https://acme.com"
                            className={`${inputCls} ${err('website') ? inputErrorCls : ''}`}
                          />
                        </Field>
                      </div>
                    </fieldset>

                    <fieldset className="mt-7">
                      <legend className={labelCls}>02 · Business context</legend>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field id="bk-size" label="Team size" required error={err('companySize')}>
                          <select
                            id="bk-size"
                            value={form.companySize}
                            onChange={(e) => set('companySize', e.target.value)}
                            aria-invalid={!!err('companySize')}
                            className={`${inputCls} ${!form.companySize ? 'text-muted/60' : ''} ${err('companySize') ? inputErrorCls : ''}`}
                          >
                            <option value="" disabled>
                              Select…
                            </option>
                            {COMPANY_SIZES.map((s) => (
                              <option key={s} value={s}>
                                {s} people
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field id="bk-industry" label="Industry" required error={err('industry')}>
                          <select
                            id="bk-industry"
                            value={form.industry}
                            onChange={(e) => set('industry', e.target.value)}
                            aria-invalid={!!err('industry')}
                            className={`${inputCls} ${!form.industry ? 'text-muted/60' : ''} ${err('industry') ? inputErrorCls : ''}`}
                          >
                            <option value="" disabled>
                              Select…
                            </option>
                            {INDUSTRY_NAMES.map((i) => (
                              <option key={i} value={i}>
                                {i}
                              </option>
                            ))}
                            <option value="Other">Other</option>
                          </select>
                        </Field>
                      </div>
                    </fieldset>

                    <fieldset className="mt-7">
                      <legend className={labelCls}>03 · What you need</legend>
                      <Field id="bk-services" label="Services interested in" required error={err('services')}>
                        <div id="bk-services" className="flex flex-wrap gap-2 pt-1">
                          {SERVICE_NAMES.map((service) => {
                            const active = form.services.includes(service)
                            return (
                              <button
                                key={service}
                                type="button"
                                onClick={() => toggleService(service)}
                                aria-pressed={active}
                                className={`inline-flex min-h-[36px] items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                                  active
                                    ? 'border-frost/50 bg-gradient-to-r from-primary to-navy text-white shadow-sm'
                                    : 'border-frost/15 bg-white/60 text-muted hover:border-frost/35 hover:text-frost'
                                }`}
                              >
                                {service}
                              </button>
                            )
                          })}
                        </div>
                      </Field>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <Field id="bk-engagement" label="How would you like to start?" required error={err('engagement')}>
                          <select
                            id="bk-engagement"
                            value={form.engagement}
                            onChange={(e) => set('engagement', e.target.value)}
                            aria-invalid={!!err('engagement')}
                            className={`${inputCls} ${!form.engagement ? 'text-muted/60' : ''} ${err('engagement') ? inputErrorCls : ''}`}
                          >
                            <option value="" disabled>
                              Select…
                            </option>
                            {ENGAGEMENT_NAMES.map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field id="bk-budget" label="Budget range" required error={err('budget')}>
                          <select
                            id="bk-budget"
                            value={form.budget}
                            onChange={(e) => set('budget', e.target.value)}
                            aria-invalid={!!err('budget')}
                            className={`${inputCls} ${!form.budget ? 'text-muted/60' : ''} ${err('budget') ? inputErrorCls : ''}`}
                          >
                            <option value="" disabled>
                              Select…
                            </option>
                            {BUDGETS.map((b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field id="bk-timeline" label="Timeline" required error={err('timeline')}>
                          <select
                            id="bk-timeline"
                            value={form.timeline}
                            onChange={(e) => set('timeline', e.target.value)}
                            aria-invalid={!!err('timeline')}
                            className={`${inputCls} ${!form.timeline ? 'text-muted/60' : ''} ${err('timeline') ? inputErrorCls : ''}`}
                          >
                            <option value="" disabled>
                              Select…
                            </option>
                            {TIMELINES.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field id="bk-tools" label="Current tool stack">
                          <input
                            id="bk-tools"
                            type="text"
                            value={form.tools}
                            onChange={(e) => set('tools', e.target.value)}
                            placeholder="HubSpot, Slack, Notion…"
                            className={inputCls}
                          />
                        </Field>
                        <Field id="bk-challenge" label="Your costliest process or biggest challenge" required error={err('challenge')} className="sm:col-span-2">
                          <textarea
                            id="bk-challenge"
                            rows={4}
                            value={form.challenge}
                            onChange={(e) => set('challenge', e.target.value)}
                            aria-invalid={!!err('challenge')}
                            aria-describedby={err('challenge') ? 'bk-challenge-error' : undefined}
                            placeholder="e.g. Our support team spends hours daily answering the same questions across email and WhatsApp…"
                            className={`${inputCls} resize-y ${err('challenge') ? inputErrorCls : ''}`}
                          />
                        </Field>
                      </div>
                    </fieldset>

                    <fieldset className="mt-7">
                      <legend className={labelCls}>04 · Scheduling</legend>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field id="bk-date" label="Preferred day" required error={err('preferredDate')}>
                          <input
                            id="bk-date"
                            type="date"
                            min={todayStr}
                            value={form.preferredDate}
                            onChange={(e) => set('preferredDate', e.target.value)}
                            aria-invalid={!!err('preferredDate')}
                            className={`${inputCls} ${!form.preferredDate ? 'text-muted/60' : ''} ${err('preferredDate') ? inputErrorCls : ''}`}
                          />
                        </Field>
                        <Field id="bk-time" label="Time window" required error={err('preferredTime')}>
                          <select
                            id="bk-time"
                            value={form.preferredTime}
                            onChange={(e) => set('preferredTime', e.target.value)}
                            aria-invalid={!!err('preferredTime')}
                            className={`${inputCls} ${!form.preferredTime ? 'text-muted/60' : ''} ${err('preferredTime') ? inputErrorCls : ''}`}
                          >
                            <option value="" disabled>
                              Select…
                            </option>
                            {TIME_WINDOWS.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                      <div className="mt-4">
                        <span className={labelCls}>Preferred contact channel</span>
                        <div className="flex flex-wrap gap-2 pt-1" role="radiogroup" aria-label="Preferred contact channel">
                          {CHANNELS.map((channel) => (
                            <button
                              key={channel}
                              type="button"
                              role="radio"
                              aria-checked={form.contactChannel === channel}
                              onClick={() => set('contactChannel', channel)}
                              className={`inline-flex min-h-[36px] items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                                form.contactChannel === channel
                                  ? 'border-frost/50 bg-gradient-to-r from-primary to-navy text-white'
                                  : 'border-frost/15 bg-white/60 text-muted hover:border-frost/35 hover:text-frost'
                              }`}
                            >
                              {channel}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4">
                        <Field id="bk-referral" label="How did you hear about us?">
                          <select
                            id="bk-referral"
                            value={form.referral}
                            onChange={(e) => set('referral', e.target.value)}
                            className={`${inputCls} ${!form.referral ? 'text-muted/60' : ''}`}
                          >
                            <option value="">Prefer not to say</option>
                            {REFERRALS.map((r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    </fieldset>

                    <div className="mt-7 border-t border-frost/10 pt-6">
                      <label htmlFor="bk-consent" className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted">
                        <input
                          id="bk-consent"
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => set('consent', e.target.checked)}
                          aria-invalid={!!err('consent')}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#1d4f8f]"
                        />
                        <span>
                          I agree that The Edge Agent may use these details to prepare for and follow up on this
                          discovery call. No spam, ever. {err('consent') && <em className="block font-medium text-rose-600">{err('consent')}</em>}
                        </span>
                      </label>

                      <button
                        type="submit"
                        className="btn-glow group mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-navy px-6 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:scale-[1.02]"
                      >
                        Request my discovery call
                        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </button>

                      <button
                        type="button"
                        onClick={() => window.dispatchEvent(new CustomEvent('edge-ai:open'))}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-frost/30 px-4 py-3 text-xs font-semibold text-muted transition-colors duration-300 hover:border-frost/50 hover:text-frost"
                      >
                        <MessageCircle size={14} className="text-frost" />
                        Not ready to book? Ask EDGE AI first
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
