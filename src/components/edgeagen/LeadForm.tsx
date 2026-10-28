import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react'
import { submitLead, type LeadType } from '../../lib/leads'

const INTERESTS = [
  'AI product discovery',
  'Product page assistant',
  'Re-engagement automation',
  'Enterprise deployment',
  'Partnerships',
  'Something else',
]

const SIZES = ['1–10', '11–50', '51–200', '201–1,000', '1,000+']

export function LeadForm({ type }: { type: LeadType }) {
  const formRef = useRef<HTMLFormElement>(null)
  const startedAt = useRef(Date.now())
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const isDemo = type === 'demo'

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = formRef.current
    if (!form || !form.checkValidity()) {
      form?.reportValidity()
      return
    }

    const data = new FormData(form)
    setStatus('sending')
    setError('')

    const result = await submitLead({
      type,
      firstName: String(data.get('firstName') ?? ''),
      lastName: String(data.get('lastName') ?? ''),
      email: String(data.get('email') ?? ''),
      company: String(data.get('company') ?? ''),
      website: String(data.get('website') ?? ''),
      companySize: String(data.get('companySize') ?? ''),
      interest: String(data.get('interest') ?? ''),
      message: String(data.get('message') ?? ''),
      consent: data.get('consent') === 'on',
      source: type,
      startedAt: startedAt.current,
      honeypot: String(data.get('companyWebsite') ?? ''),
    })

    if (result.ok) {
      setStatus('success')
      form.reset()
      return
    }

    setError(result.error)
    setStatus('error')
  }

  if (status === 'success') {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[24px] border border-white/[0.1] bg-[#0d0d0d] p-8 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-ea-lime/10 text-ea-lime">
          <CheckCircle2 size={26} strokeWidth={1.6} />
        </div>
        <h3 className="mt-6 font-ea-display text-3xl tracking-[-0.04em] text-white">
          {isDemo ? 'Your demo request is in.' : 'Message received.'}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-6 text-white/48">
          {isDemo
            ? 'Our team will reach out within one business day to learn about your catalog and walk through the platform.'
            : 'Thanks for reaching out. Our team will review your note and get back to you shortly.'}
        </p>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="rounded-[24px] border border-white/[0.1] bg-[#0d0d0d] p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="ea-label" htmlFor={`${type}-firstName`}>
            First name
          </label>
          <input id={`${type}-firstName`} name="firstName" className="ea-field" autoComplete="given-name" required minLength={2} placeholder="Alex" />
        </div>
        <div>
          <label className="ea-label" htmlFor={`${type}-lastName`}>
            Last name
          </label>
          <input id={`${type}-lastName`} name="lastName" className="ea-field" autoComplete="family-name" placeholder="Morgan" />
        </div>
        <div>
          <label className="ea-label" htmlFor={`${type}-email`}>
            Work email
          </label>
          <input id={`${type}-email`} name="email" type="email" className="ea-field" autoComplete="email" required placeholder="alex@company.com" />
        </div>
        <div>
          <label className="ea-label" htmlFor={`${type}-company`}>
            Company
          </label>
          <input id={`${type}-company`} name="company" className="ea-field" autoComplete="organization" required minLength={2} placeholder="Company name" />
        </div>
        <div>
          <label className="ea-label" htmlFor={`${type}-website`}>
            Website
          </label>
          <input id={`${type}-website`} name="website" className="ea-field" autoComplete="url" placeholder="company.com" />
        </div>
        <div>
          <label className="ea-label" htmlFor={`${type}-size`}>
            Company size
          </label>
          <select id={`${type}-size`} name="companySize" className="ea-field" defaultValue="">
            <option value="" disabled>
              Select size
            </option>
            {SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="ea-label" htmlFor={`${type}-interest`}>
            What are you exploring?
          </label>
          <select id={`${type}-interest`} name="interest" className="ea-field" defaultValue={isDemo ? 'AI product discovery' : ''}>
            <option value="" disabled>
              Select an area
            </option>
            {INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="ea-label" htmlFor={`${type}-message`}>
            {isDemo ? 'Anything we should know?' : 'How can we help?'}
          </label>
          <textarea
            id={`${type}-message`}
            name="message"
            className="ea-field"
            required={!isDemo}
            minLength={isDemo ? undefined : 10}
            placeholder={isDemo ? 'Catalog size, current stack, timeline…' : 'Tell us about your store, catalog, and what you are trying to solve.'}
          />
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${type}-companyWebsite`}>Company website</label>
        <input id={`${type}-companyWebsite`} name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-[11px] leading-5 text-white/38">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 rounded border-white/20 bg-transparent accent-[#22D3EE]"
        />
        <span>
          I agree to  <b>edgeagen</b> contacting me about this request. We will only use these details to respond and will not sell them.
        </span>
      </label>

      {status === 'error' ? (
        <p role="alert" className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-[12px] text-red-300">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="ea-button ea-button-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            {isDemo ? 'Request a demo' : 'Send message'}
            <ArrowUpRight size={16} />
          </>
        )}
      </button>

      <p className="mt-3 text-center text-[10px] text-white/28">
        {isDemo ? 'A 30-minute walkthrough. No pressure, no generic deck.' : 'We usually reply within one business day.'}
      </p>
    </form>
  )
}
