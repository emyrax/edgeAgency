import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Loader2,
  MessageCircle,
  X,
} from 'lucide-react'
import { COURSE, EXPERIENCE_OPTIONS, type TierId } from '../data/courseData'
import { submitEnrollment } from '../lib/enrollments'
import {
  EMPTY_ENROLLMENT,
  validateEnrollment,
  type EnrollmentErrors,
  type EnrollmentFormState,
} from '../lib/validation'

type Props = {
  open: boolean
  defaultTier: TierId
  onClose: () => void
}

type ModalErrors = EnrollmentErrors & { tier?: string }

type ModalForm = EnrollmentFormState & { tier: TierId | '' }

const INPUT_IDS = {
  fullName: 'valino-enroll-name',
  email: 'valino-enroll-email',
  whatsapp: 'valino-enroll-whatsapp',
  experience: 'valino-enroll-experience',
  note: 'valino-enroll-note',
  consent: 'valino-enroll-consent',
} as const

export function EnrollmentModal({ open, defaultTier, onClose }: Props) {
  const [form, setForm] = useState<ModalForm>({ ...EMPTY_ENROLLMENT, tier: defaultTier })
  const [errors, setErrors] = useState<ModalErrors>({})
  const [company, setCompany] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState<{ id?: string } | null>(null)

  const panelRef = useRef<HTMLDivElement>(null)
  const startedAtRef = useRef(Date.now())
  const submittingRef = useRef(false)

  submittingRef.current = submitting

  useEffect(() => {
    if (!open) return
    setForm({ ...EMPTY_ENROLLMENT, tier: defaultTier })
    setErrors({})
    setCompany('')
    setSubmitting(false)
    setFormError('')
    setSuccess(null)
    startedAtRef.current = Date.now()
  }, [open, defaultTier])

  useEffect(() => {
    if (!open) return

    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(() => {
      const firstField = panelRef.current?.querySelector<HTMLInputElement>(
        `#${INPUT_IDS.fullName}`,
      )
      firstField?.focus()
    }, 60)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submittingRef.current) {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)

      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus()
    }
  }, [open, onClose])

  const selectedTier = COURSE.tiers.find((tier) => tier.id === form.tier) ?? COURSE.tiers[0]

  function updateField<K extends keyof EnrollmentFormState>(key: K, value: EnrollmentFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setFormError('')
  }

  function updateTier(tier: TierId) {
    setForm((current) => ({ ...current, tier }))
    setErrors((current) => ({ ...current, tier: undefined }))
    setFormError('')
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const nextErrors: ModalErrors = validateEnrollment(form)

    if (!form.tier) {
      nextErrors.tier = 'Please choose a class tier.'
    }

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors)
      setFormError('Please check the highlighted fields and try again.')
      window.setTimeout(() => {
        panelRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus()
      }, 0)
      return
    }

    if (!form.tier) return

    setSubmitting(true)
    setFormError('')

    const result = await submitEnrollment({
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      whatsapp: form.whatsapp.trim(),
      tier: form.tier,
      experience: form.experience || undefined,
      note: form.note.trim() || undefined,
      consent: form.consent,
      startedAt: startedAtRef.current,
      honeypot: company || undefined,
    })

    setSubmitting(false)

    if (!result.ok) {
      setFormError(result.error)
      return
    }

    setSuccess({ id: result.id })
  }

  const confirmationMessage = encodeURIComponent(
    [
      `Hi Valino Comedies! I just registered for the ${selectedTier.name} tier.`,
      '',
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Tier: ${selectedTier.name} (${selectedTier.priceLabel})`,
      success?.id ? `Reference: ${success.id}` : '',
      '',
      'Please send me payment and class details.',
    ]
      .filter(Boolean)
      .join('\n'),
  )

  const whatsappLink = `${COURSE.phones.whatsappHref}?text=${confirmationMessage}`

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="v-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !submittingRef.current) {
              onClose()
            }
          }}
        >
          <motion.div
            ref={panelRef}
            className="v-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="valino-enroll-title"
            aria-describedby="valino-enroll-description"
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="v-modal-close"
              aria-label="Close enrollment form"
              onClick={onClose}
              disabled={submitting}
            >
              <X size={16} />
            </button>

            {success ? (
              <div className="v-success" role="status">
                <span className="v-success-icon">
                  <Check size={26} strokeWidth={2.2} />
                </span>
                <h2 id="valino-enroll-title" className="v-modal-title">
                  You&apos;re on the list.
                </h2>
                <p id="valino-enroll-description" className="v-modal-sub">
                  Your {selectedTier.name} reservation was received. Send us a WhatsApp message now to confirm your
                  seat and get payment details.
                </p>

                {success.id ? (
                  <div className="v-success-ref">
                    <span>Reference</span>
                    <code>{success.id.slice(0, 10).toUpperCase()}</code>
                  </div>
                ) : null}

                <a href={whatsappLink} target="_blank" rel="noreferrer" className="v-button v-button-primary v-button-block">
                  <MessageCircle size={15} />
                  Continue on WhatsApp
                  <ArrowUpRight size={14} />
                </a>
                <button type="button" className="v-button v-button-ghost v-button-block" onClick={onClose}>
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="v-modal-kicker">Enrollment</span>
                <h2 id="valino-enroll-title" className="v-modal-title">
                  Secure your seat.
                </h2>
                <p id="valino-enroll-description" className="v-modal-sub">
                  You&apos;re registering for <strong>{selectedTier.name}</strong> at{' '}
                  <strong>{selectedTier.priceLabel}</strong>. Share your details and we&apos;ll continue on WhatsApp.
                </p>

                <form className="v-form" onSubmit={handleSubmit} noValidate>
                  <div className="v-form-grid">
                    <div className="v-form-row">
                      <label className="v-label" htmlFor={INPUT_IDS.fullName}>
                        Full name <span>*</span>
                      </label>
                      <input
                        id={INPUT_IDS.fullName}
                        className="v-field"
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.fullName}
                        onChange={(event) => updateField('fullName', event.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'valino-error-name' : undefined}
                        required
                      />
                      {errors.fullName ? (
                        <span id="valino-error-name" className="v-error">
                          {errors.fullName}
                        </span>
                      ) : null}
                    </div>

                    <div className="v-form-row">
                      <label className="v-label" htmlFor={INPUT_IDS.email}>
                        Email <span>*</span>
                      </label>
                      <input
                        id={INPUT_IDS.email}
                        className="v-field"
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        spellCheck={false}
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={(event) => updateField('email', event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'valino-error-email' : undefined}
                        required
                      />
                      {errors.email ? (
                        <span id="valino-error-email" className="v-error">
                          {errors.email}
                        </span>
                      ) : null}
                    </div>

                    <div className="v-form-row">
                      <label className="v-label" htmlFor={INPUT_IDS.whatsapp}>
                        WhatsApp number <span>*</span>
                      </label>
                      <input
                        id={INPUT_IDS.whatsapp}
                        className="v-field"
                        type="tel"
                        name="whatsapp"
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="0813 268 4191"
                        value={form.whatsapp}
                        onChange={(event) => updateField('whatsapp', event.target.value)}
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={errors.whatsapp ? 'valino-error-whatsapp' : undefined}
                        required
                      />
                      {errors.whatsapp ? (
                        <span id="valino-error-whatsapp" className="v-error">
                          {errors.whatsapp}
                        </span>
                      ) : null}
                    </div>

                    <div className="v-form-row">
                      <label className="v-label" htmlFor={INPUT_IDS.experience}>
                        Experience
                      </label>
                      <select
                        id={INPUT_IDS.experience}
                        className="v-select"
                        name="experience"
                        value={form.experience}
                        onChange={(event) => updateField('experience', event.target.value)}
                      >
                        <option value="">Select your level</option>
                        {EXPERIENCE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="v-form-row v-form-row--full">
                      <fieldset className="v-fieldset" aria-describedby={errors.tier ? 'valino-error-tier' : undefined}>
                        <legend className="v-label">
                          Choose your tier <span>*</span>
                        </legend>
                        <div className="v-radio-grid" style={{ marginTop: 6 }}>
                          {COURSE.tiers.map((tier) => (
                            <label
                              key={tier.id}
                              className={`v-tier-radio ${form.tier === tier.id ? 'is-selected' : ''}`}
                            >
                              <input
                                type="radio"
                                name="tier"
                                value={tier.id}
                                checked={form.tier === tier.id}
                                onChange={() => updateTier(tier.id)}
                                aria-invalid={Boolean(errors.tier)}
                                className="sr-only"
                              />
                              <span className="v-tier-radio-name">{tier.name}</span>
                              <span className="v-tier-radio-price">{tier.priceLabel}</span>
                            </label>
                          ))}
                        </div>
                        {errors.tier ? (
                          <span id="valino-error-tier" className="v-error">
                            {errors.tier}
                          </span>
                        ) : null}
                      </fieldset>
                    </div>

                    <div className="v-form-row v-form-row--full">
                      <label className="v-label" htmlFor={INPUT_IDS.note}>
                        Anything we should know? <span className="v-optional">Optional</span>
                      </label>
                      <textarea
                        id={INPUT_IDS.note}
                        className="v-textarea"
                        name="note"
                        placeholder="Your goals, questions, or what you want to create..."
                        maxLength={500}
                        value={form.note}
                        onChange={(event) => updateField('note', event.target.value)}
                        aria-invalid={Boolean(errors.note)}
                        aria-describedby={errors.note ? 'valino-error-note' : undefined}
                      />
                      {errors.note ? (
                        <span id="valino-error-note" className="v-error">
                          {errors.note}
                        </span>
                      ) : null}
                    </div>

                    <div className="v-form-row v-form-row--full">
                      <label className="v-consent" htmlFor={INPUT_IDS.consent}>
                        <input
                          id={INPUT_IDS.consent}
                          type="checkbox"
                          name="consent"
                          checked={form.consent}
                          onChange={(event) => updateField('consent', event.target.checked)}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? 'valino-error-consent' : undefined}
                          required
                        />
                        <span>
                          I agree to be contacted by <strong>Valino Comedies</strong> about this class via email or
                          WhatsApp.
                        </span>
                      </label>
                      {errors.consent ? (
                        <span id="valino-error-consent" className="v-error">
                          {errors.consent}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="v-honeypot" aria-hidden="true">
                    <label htmlFor="valino-company">Company</label>
                    <input
                      id="valino-company"
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={company}
                      onChange={(event) => setCompany(event.target.value)}
                    />
                  </div>

                  {formError ? (
                    <div className="v-form-alert" role="alert">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <AlertCircle size={13} />
                        {formError}
                      </span>{' '}
                      You can also{' '}
                      <a href={COURSE.phones.whatsappHref} target="_blank" rel="noreferrer">
                        continue on WhatsApp
                      </a>
                      .
                    </div>
                  ) : null}

                  <div className="v-form-submit">
                    <button
                      type="submit"
                      className="v-button v-button-primary"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          Reserving your seat...
                        </>
                      ) : (
                        <>
                          Reserve my seat
                          <ArrowUpRight size={15} />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="v-form-foot">
                    Your details are only used for this class. Registration does not take payment.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
