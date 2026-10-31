import { Resend } from 'resend'

const RESEND_API_KEY = process.env.RESEND_API_KEY
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL
const ADMIN_EMAIL = process.env.ENROLLMENT_ADMIN_EMAIL ?? 'emyrax.ai@gmail.com'
const SITE_URL = process.env.SITE_URL ?? 'https://edgeagen.xyz'
const CLASS_URL = `${SITE_URL}/community/valino-comdies`
const WHATSAPP_NUMBER = '2348132684191'
const WHATSAPP_DISPLAY = '08132684191'
const COMMUNITY_URL =
  'https://chat.whatsapp.com/E9oUdgtHGoR5qEmWMDslRh?s=cl&p=a&mlu=4&ilr=4'
const EDGE_AI_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb8hEnL8aKvLEL6j903j'

const EDGEAGEN_SOCIALS = [
  { label: 'YouTube', href: 'https://www.youtube.com/@edge_agen' },
  { label: 'X', href: 'https://x.com/edge_agen' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/edge_agen' },
] as const

export type EnrollmentEmailRecord = {
  id: string
  fullName: string
  email: string
  whatsapp: string
  tier: string
  tierName: string
  price: number
  currency: string
  experience: string
  note: string
  source: string
}

export type EnrollmentEmailResult = {
  configured: boolean
  sent: boolean
  error?: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatPrice(price: number, currency: string): string {
  return `${currency === 'NGN' ? '\u20a6' : `${currency} `}${price.toLocaleString('en-NG')}`
}

function referenceFor(id: string): string {
  return id.slice(0, 10).toUpperCase()
}

function whatsappLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

function registrationMessage(enrollment: EnrollmentEmailRecord): string {
  return [
    `Hi Valino Comedies! I just registered for the ${enrollment.tierName} tier.`,
    '',
    `Name: ${enrollment.fullName}`,
    `Email: ${enrollment.email}`,
    `Tier: ${enrollment.tierName} (${formatPrice(enrollment.price, enrollment.currency)})`,
    `Reference: ${referenceFor(enrollment.id)}`,
    '',
    'Please confirm my seat and send me the payment details.',
  ].join('\n')
}

function shell(preheader: string, title: string, content: string): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="dark" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;padding:0;background:#08090a;color:#f5f5f0;font-family:Arial,Helvetica,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#08090a;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;background:#101216;border:1px solid #282b31;border-radius:20px;overflow:hidden;">
            <tr>
              <td style="padding:28px 28px 22px;border-bottom:1px solid #282b31;background:#0d0f12;">
                <div style="font-size:22px;font-weight:700;letter-spacing:-0.5px;color:#ffc700;">Valino Comedies</div>
                <div style="margin-top:6px;font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#777a80;">Content Creation &amp; Video Editing Class</div>
              </td>
            </tr>
            <tr>
              <td style="padding:30px 28px 34px;">${content}</td>
            </tr>
            <tr>
              <td style="padding:20px 28px;border-top:1px solid #282b31;background:#0d0f12;color:#777a80;font-size:11px;line-height:1.7;">
                Valino Comedies &middot; WhatsApp ${WHATSAPP_DISPLAY}<br />
                Registration does not take payment. Payment details are shared on WhatsApp after registration.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

function button(label: string, href: string): string {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;border-radius:999px;background:#ffc700;color:#08090a;font-size:13px;font-weight:700;text-decoration:none;padding:13px 20px;">${escapeHtml(label)}</a>`
}

function outlineButton(label: string, href: string): string {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;border-radius:999px;border:1px solid #34383f;color:#f5f5f0;font-size:13px;font-weight:700;text-decoration:none;padding:12px 19px;">${escapeHtml(label)}</a>`
}

function studentHtml(enrollment: EnrollmentEmailRecord): string {
  const reference = referenceFor(enrollment.id)
  const socialLinks = EDGEAGEN_SOCIALS.map(
    (social) => `<a href="${escapeHtml(social.href)}" style="display:inline-block;margin:0 8px 8px 0;border:1px solid #34383f;border-radius:999px;color:#f5f5f0;font-size:12px;font-weight:700;text-decoration:none;padding:9px 14px;">${escapeHtml(social.label)}</a>`,
  ).join('')

  return shell(
    `Your ${enrollment.tierName} registration for the Valino Comedies class`,
    'Your Valino Comedies registration',
    `<h1 style="margin:0;color:#f5f5f0;font-size:29px;line-height:1.1;letter-spacing:-0.9px;">You&apos;re on the list.</h1>
     <p style="margin:12px 0 0;color:#a3a39b;font-size:14px;line-height:1.7;">Hi ${escapeHtml(enrollment.fullName)}, your <strong style="color:#ffc700;">${escapeHtml(enrollment.tierName)}</strong> registration for the Content Creation &amp; Video Editing Class was successful.</p>
     <p style="margin:8px 0 0;color:#a3a39b;font-size:14px;line-height:1.7;">Your seat is confirmed after payment is verified on WhatsApp.</p>
     <div style="margin:22px 0;border:1px solid #34383f;border-radius:14px;background:#15181d;padding:16px 18px;">
       <div style="color:#777a80;font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;">Your reference</div>
       <div style="margin-top:6px;color:#ffc700;font-size:20px;font-weight:700;letter-spacing:1px;">${escapeHtml(reference)}</div>
       <div style="margin-top:12px;color:#a3a39b;font-size:12px;line-height:1.6;">${escapeHtml(enrollment.tierName)} &middot; ${escapeHtml(formatPrice(enrollment.price, enrollment.currency))}</div>
     </div>
     <div style="margin:26px 0 0;padding-top:24px;border-top:1px solid #282b31;">
       <h2 style="margin:0 0 8px;color:#f5f5f0;font-size:17px;line-height:1.3;">Join the community</h2>
       <p style="margin:0 0 14px;color:#a3a39b;font-size:13px;line-height:1.7;">Get class updates, ask questions, and meet other students in the WhatsApp community.</p>
       ${button('Join the community', COMMUNITY_URL)}
       <p style="margin:18px 0 14px;color:#a3a39b;font-size:13px;line-height:1.7;">Follow the EDGE AI channel on WhatsApp for tools, opportunities, and creative updates.</p>
       ${outlineButton('Follow EDGE AI channel', EDGE_AI_CHANNEL_URL)}
     </div>
     <div style="margin:26px 0 0;padding-top:24px;border-top:1px solid #282b31;">
       <h2 style="margin:0 0 8px;color:#f5f5f0;font-size:17px;line-height:1.3;">Next step: confirm on WhatsApp</h2>
       <p style="margin:0 0 16px;color:#a3a39b;font-size:13px;line-height:1.7;">Send us the pre-filled WhatsApp message to confirm your seat and receive the payment details. Your class date and venue will also be shared there once confirmed.</p>
       ${button('Continue on WhatsApp', whatsappLink(registrationMessage(enrollment)))}
     </div>
     <div style="margin-top:28px;padding-top:24px;border-top:1px solid #282b31;">
       <div style="color:#ffc700;font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;">In partnership with Edgeagen</div>
       <p style="margin:10px 0 12px;color:#a3a39b;font-size:13px;line-height:1.7;">This masterclass is supported by Edgeagen. Their partnership helps make the class available at a subsidized rate. Follow Edgeagen for more tools, packages, and creative opportunities.</p>
       <div>${socialLinks}</div>
     </div>
     <p style="margin:22px 0 0;color:#777a80;font-size:11px;line-height:1.7;">Class date: 10th November 2026 &middot; Venue: University of Nigeria, Nsukka (UNN) Campus</p>
     <p style="margin:8px 0 0;color:#777a80;font-size:11px;line-height:1.7;">Need help? Call or WhatsApp ${WHATSAPP_DISPLAY} or reply to this email.</p>`,
  )
}

function studentText(enrollment: EnrollmentEmailRecord): string {
  return [
    `Hi ${enrollment.fullName},`,
    '',
    `Your ${enrollment.tierName} registration for the Content Creation & Video Editing Class was successful.`,
    'Your seat is confirmed after payment is verified on WhatsApp.',
    '',
    `Reference: ${referenceFor(enrollment.id)}`,
    `Tier: ${enrollment.tierName} (${formatPrice(enrollment.price, enrollment.currency)})`,
    '',
    'JOIN THE COMMUNITY',
    'Get class updates, ask questions, and meet other students:',
    COMMUNITY_URL,
    '',
    'FOLLOW THE EDGE AI CHANNEL',
    'Tools, opportunities, and creative updates:',
    EDGE_AI_CHANNEL_URL,
    '',
    'NEXT STEP: CONFIRM ON WHATSAPP',
    'Confirm your seat and get payment details:',
    whatsappLink(registrationMessage(enrollment)),
    '',
    'Class Start date: 10th, November 2026',
    'Venue: University of Nigeria, Nsukka (UNN) Campus',
    '',
    'In partnership with Edgeagen: their support helps make this class available at a subsidized rate.',
    'Follow Edgeagen:',
    ...EDGEAGEN_SOCIALS.map((social) => `${social.label}: ${social.href}`),
    '',
    'Registration does not take payment. Payment details are shared on WhatsApp after registration.',
    '',
    `Valino Comedies | WhatsApp ${WHATSAPP_DISPLAY}`,
    CLASS_URL,
  ].join('\n')
}

export async function sendEnrollmentConfirmation(
  enrollment: EnrollmentEmailRecord,
): Promise<EnrollmentEmailResult> {
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) {
    return {
      configured: false,
      sent: false,
      error: 'RESEND_API_KEY or RESEND_FROM_EMAIL is not configured.',
    }
  }

  const resend = new Resend(RESEND_API_KEY)

  try {
    const result = await resend.emails.send(
      {
        from: RESEND_FROM_EMAIL,
        to: [enrollment.email],
        replyTo: ADMIN_EMAIL,
        subject: `Your Valino Comedies registration is received — ${enrollment.tierName}`,
        html: studentHtml(enrollment),
        text: studentText(enrollment),
      },
      {
        signal: AbortSignal.timeout(6_000),
        idempotencyKey: `valino-confirmation-${enrollment.id}`,
      },
    )

    if (result.error) {
      return { configured: true, sent: false, error: result.error.message }
    }

    return { configured: true, sent: true }
  } catch (error) {
    return {
      configured: true,
      sent: false,
      error: error instanceof Error ? error.message : 'Unknown email error',
    }
  }
}
