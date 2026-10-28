export type EnrollmentFormState = {
  fullName: string
  email: string
  whatsapp: string
  experience: string
  note: string
  consent: boolean
}

export type EnrollmentField = keyof EnrollmentFormState

export type EnrollmentErrors = Partial<Record<EnrollmentField, string>>

export const EMPTY_ENROLLMENT: EnrollmentFormState = {
  fullName: '',
  email: '',
  whatsapp: '',
  experience: '',
  note: '',
  consent: false,
}

const EMAIL_RE = /^\S+@\S+\.\S+$/

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

export function normalizeWhatsApp(value: string): string {
  const digits = digitsOnly(value)

  if (!digits) return ''
  if (digits.startsWith('234')) return `+${digits}`
  if (digits.startsWith('0')) return `+234${digits.slice(1)}`

  return `+${digits}`
}

export function validateEnrollment(form: EnrollmentFormState): EnrollmentErrors {
  const errors: EnrollmentErrors = {}
  const name = form.fullName.trim()
  const email = form.email.trim()
  const whatsappDigits = digitsOnly(form.whatsapp)

  if (name.length < 2) {
    errors.fullName = 'Please enter your full name.'
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (whatsappDigits.length < 10 || whatsappDigits.length > 15) {
    errors.whatsapp = 'Enter a valid WhatsApp number, including the country code if you are outside Nigeria.'
  }

  if (form.note.trim().length > 500) {
    errors.note = 'Please keep your note under 500 characters.'
  }

  if (!form.consent) {
    errors.consent = 'Please agree to be contacted about your registration.'
  }

  return errors
}
