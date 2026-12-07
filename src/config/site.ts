/**
 * ------------------------------------------------------------------
 *  WebLab — central site configuration
 * ------------------------------------------------------------------
 *  Fill in the real contact details and social accounts here.
 *  Anything left empty is simply hidden on the website. Nothing is
 *  invented or shown as a fake placeholder to visitors.
 */

export type SocialId = 'instagram' | 'facebook' | 'linkedin' | 'tiktok' | 'behance'

export interface SocialLink {
  id: SocialId
  label: string
  /** Full profile URL, e.g. https://instagram.com/weblab — leave '' to hide */
  url: string
}

export const siteConfig = {
  name: 'WebLab',
  /** Public URL, e.g. https://weblab.al — set VITE_SITE_URL (see .env.example). Trailing slashes are removed. */
  url: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? '').trim().replace(/\/+$/, ''),

  contact: {
    /** e.g. 'hello@weblab.al' — leave '' to hide */
    email: '',
    /** e.g. '+355 69 000 0000' — leave '' to hide */
    phone: '',
    /** WhatsApp number in international format without + or spaces, e.g. '355690000000' */
    whatsapp: '',
    /** e.g. 'Tiranë, Shqipëri' — leave '' to hide */
    location: '',
    /** Office hours text, e.g. 'E hënë – E premte, 09:00 – 18:00' */
    hours: '',
  },

  social: [
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'facebook', label: 'Facebook', url: '' },
    { id: 'linkedin', label: 'LinkedIn', url: '' },
    { id: 'tiktok', label: 'TikTok', url: '' },
    { id: 'behance', label: 'Behance', url: '' },
  ] as SocialLink[],

  /**
   * Business details used for Google (page titles, structured data, Google Maps).
   * Keep them identical to your Google Business Profile.
   */
  business: {
    /** Shown in page titles, e.g. "Web Design … në Shqipëri". Change to your city (e.g. Tiranë / Tirana) if you prefer. */
    region: { sq: 'Shqipëri', en: 'Albania' },
    /** Postal address — fill in only if clients can visit you. Leave empty for a service-area business. */
    address: { street: '', city: '', postalCode: '', country: 'AL' },
    /** Countries you serve (English names, used by Google) */
    areaServed: ['Albania'],
  },

  form: {
    /**
     * Endpoint that receives the inquiry form as a JSON POST.
     * Set VITE_FORM_ENDPOINT in .env (see .env.example). Works with
     * Formspree, Getform, Basin or a custom backend.
     */
    endpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '',
  },

  legal: {
    /** Shown on Privacy Policy / Terms pages */
    lastUpdated: '30.11.2026',
  },
}

export const activeSocials = () => siteConfig.social.filter((s) => s.url.trim() !== '')
export const hasContactDetails = () =>
  Object.values(siteConfig.contact).some((v) => v.trim() !== '')
