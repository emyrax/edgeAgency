# Plan: Update Valino Community Enrollment Workflow with Paystack + Email

## Goal
Update the `/community/valino-comdies` enrollment flow so that form submission saves to DB first, then redirects to Paystack for payment, and only on payment success sends an email to `emyrax.ai@gmail.com` and shows the confirmation modal. Update tier prices and enforce Early Bird cap of 10.

## Affected files

| File | Change |
|------|--------|
| `src/features/valino-community/data/courseData.ts` | Update tier prices: Early Bird ₦25,000 ($18.58, first 10 only), Regular ₦30,000 ($22.29), VIP ₦100,000 ($74.30). Add `usd` price and `maxSlots` (10 for early-bird). |
| `api/enrollments.ts` | Update `TIERS` prices to match. Add `maxSlots` per tier. Validate early-bird count (< 10) before accepting. Set `status: 'pending-payment'` on write. Return `{ ok, id, price, tierName }`. |
| `src/features/valino-community/lib/enrollments.ts` | Client `submitEnrollment()` stays the same (POST to /api/enrollments, 15s timeout). Add `initializePayment(enrollmentId, amount)` → POST to `/api/paystack/initialize`, returns `{ url }`. |
| `src/features/valino-community/components/EnrollmentModal.tsx` | Add `paymentStatus` state ('idle' \| 'pending' \| 'paid' \| 'failed'). On form submit: save to DB, then call `initializePayment()`, redirect `window.location.href = url`. Success screen only renders when `paymentStatus === 'paid'`. WhatsApp deep link includes name, email, tier, price label, reference ID. |
| `api/paystack/initialize.ts` | **NEW** Vercel function. POST body: `{ enrollmentId, amount, email, fullName }`. Creates Paystack transaction via `https://api.paystack.co/transaction/initialize` using `PAYSTACK_SECRET_KEY`. Returns `{ url, reference }`. Updates Firestore doc with `paystackReference`. |
| `api/paystack/callback.ts` | **NEW** Vercel function. Paystack redirect/webhook endpoint. Verifies payment via PayStack `transaction/verify/{reference}`. On success: updates Firestore `status: 'paid'`, calls `/api/send-enrollment-email`, redirects to `?payment=success&enrollmentId=...&tier=...&price=...`. On failure: redirects to `?payment=failed`. |
| `api/send-enrollment-email.ts` | **NEW** Vercel function. Uses `resend` npm package. Sends enrollment data (name, email, whatsapp, tier, price, reference ID, note, experience) to `emyrax.ai@gmail.com`. Needs `RESEND_API_KEY` env var. |
| `src/App.tsx` | No change (route already exists at line 89). |
| `vercel.json` | Add function entries for `api/paystack/initialize.ts`, `api/paystack/callback.ts`, `api/send-enrollment-email.ts` with `maxDuration: 15`. |
| `.env.example` | Add `PAYSTACK_SECRET_KEY` and `RESEND_API_KEY` (server-side vars). |

## New env vars (set in Vercel Project Settings, not committed)
- `PAYSTACK_SECRET_KEY` — Paystack secret key (sk_test_... / sk_live_...)
- `RESEND_API_KEY` — Resend API key for sending email to emyrax.ai@gmail.com

## Data flow

1. User clicks any "Enroll"/"Reserve" button → `openEnrollment(tier)` opens `EnrollmentModal` with tier pre-selected.
2. User fills form (fullName, email, whatsapp, experience optional, note optional, tier radio, consent checkbox). Hidden honeypot "Company" field present.
3. Client validates (`validateEnrollment`). On submit: POST to `/api/enrollments`.
4. Server: validates, checks early-bird count < 10 if tier is early-bird, writes to Firestore `enrollments` with `status: 'pending-payment'`, returns `{ ok: true, id, price, tierName }`.
5. Client receives id + price → POST to `/api/paystack/initialize` → gets Paystack checkout `url` → `window.location.href = url`.
6. User pays on Paystack. Paystack redirects to `/api/paystack/callback`.
7. Callback verifies with PayStack API. If successful: update Firestore `status: 'paid'`, call `/api/send-enrollment-email` (sends all form data to emyrax.ai@gmail.com), redirect to `?payment=success&enrollmentId=...&tier=...&price=...`.
8. If failed: redirect to `?payment=failed`.
9. On page load with `?payment=success`, `EnrollmentModal` opens in success state: "You're on the list.", reference ID (first 10 chars uppercased), WhatsApp deep-link button with pre-filled message (name, email, tier, price label, reference ID), "Done" button.
10. Footer note: "Registration does not take payment. Payment details are shared on WhatsApp after registration."

## Form fields (unchanged validation rules)
| Field | Required | Validation |
|-------|----------|------------|
| Full name | Yes | Min 2 chars |
| Email | Yes | Valid format `\S+@\S+\.\S+` |
| WhatsApp number | Yes | 10–15 digits, auto-normalized to +234 format |
| Experience level | No | Select: Complete beginner / Some experience / Already creating content |
| Note | No | Max 500 chars |
| Tier | Yes | Radio: Early Bird ₦25k / Regular ₦30k / VIP ₦100k |
| Consent | Yes | Must be checked |
| Company (honeypot) | Hidden | Bot detection — if filled, submission silently succeeds server-side |

## Success screen content
- Icon: Check
- Title: "You're on the list."
- Sub: "Your {tierName} reservation was received. Send us a WhatsApp message now to confirm your seat and get payment details."
- Reference: `{id.slice(0,10).toUpperCase()}`
- Button: "Continue on WhatsApp" → deep link with pre-filled message
- Button: "Done" → close modal

## Error handling
- Server error / network failure → alert with error + fallback WhatsApp link
- 15s timeout → "The request timed out. Please try again or continue on WhatsApp."
- Early bird cap reached → "Early bird slots are fully booked. Please choose Regular or VIP."
- Payment failed → redirect to `?payment=failed` → show error in modal
- Escape key / backdrop click → close modal (unless submitting/paying)

## Validation / typecheck
- Run `npm run typecheck` (`tsc --noEmit`) after changes
- Run `npm run build` to verify Vercel functions compile
- No test suite exists; manual verification recommended

## Open decisions (resolved per user spec)
- Email: Resend via new `/api/send-enrollment-email` route
- Paystack: server-side initialize + redirect checkout (per original spec)
- Early bird cap: enforced at DB level (count existing early-bird enrollments < 10)
