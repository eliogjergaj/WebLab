import { siteConfig } from '../config/site'

export interface Inquiry {
  name: string
  email: string
  company: string
  service: string
  budget: string
  message: string
  /** Honeypot — must stay empty */
  website: string
}

export type InquiryField = 'name' | 'email' | 'service' | 'message'
export type InquiryErrors = Partial<Record<InquiryField, true>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateInquiry(v: Inquiry): InquiryErrors {
  const e: InquiryErrors = {}
  if (v.name.trim().length < 2) e.name = true
  if (!EMAIL_RE.test(v.email.trim())) e.email = true
  if (!v.service) e.service = true
  if (v.message.trim().length < 20) e.message = true
  return e
}

export type SubmitResult = 'sent' | 'unconfigured'

export const isFormConfigured = () => siteConfig.form.endpoint.trim() !== ''

/**
 * Sends the inquiry as JSON to `VITE_FORM_ENDPOINT`.
 * Compatible with Formspree / Getform / Basin or any backend that accepts JSON.
 * Never pretends to succeed: returns 'unconfigured' when no endpoint is set,
 * and throws on network / server errors.
 */
export async function submitInquiry(v: Inquiry, labels: { service: string; language: string }): Promise<SubmitResult> {
  // Bots fill hidden fields; silently accept without sending.
  if (v.website) return 'sent'

  if (!isFormConfigured()) {
    if (import.meta.env.DEV) console.warn('[WebLab] VITE_FORM_ENDPOINT is not set — the inquiry was NOT sent.')
    return 'unconfigured'
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(siteConfig.form.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: v.name.trim(),
        email: v.email.trim(),
        company: v.company.trim(),
        service: labels.service,
        budget: v.budget,
        message: v.message.trim(),
        language: labels.language,
        _subject: `Kërkesë e re projekti — ${v.name.trim()}`,
        _replyto: v.email.trim(),
        source: typeof window !== 'undefined' ? window.location.href : '',
      }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`)
    return 'sent'
  } finally {
    clearTimeout(timer)
  }
}

/** mailto: fallback with the visitor's message prefilled */
export function inquiryMailto(email: string, v: Inquiry, serviceLabel: string) {
  const header = [
    `Emri: ${v.name}`,
    `Email: ${v.email}`,
    v.company && `Kompania: ${v.company}`,
    `Shërbimi: ${serviceLabel}`,
    v.budget && `Buxheti: ${v.budget}`,
  ].filter(Boolean)
  const body = `${header.join('\n')}\n\n${v.message}`
  return `mailto:${email}?subject=${encodeURIComponent(`Kërkesë projekti — ${v.name}`)}&body=${encodeURIComponent(body)}`
}
