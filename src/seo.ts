/**
 * ------------------------------------------------------------------
 *  SEO — one source of truth for every page's <head>
 * ------------------------------------------------------------------
 *  Used in two places:
 *   • at build time (scripts/prerender.mjs) to write a complete static
 *     HTML file per page and language, so Google, Bing and social
 *     networks see the real title, text and structured data;
 *   • in the browser, to update <head> while visitors navigate.
 */
import { activeSocials, siteConfig } from './config/site'
import { getService, services } from './data/services'
import { getDictionary, localeFromPath, localizePath, locales, pick, stripLocale, type Locale } from './i18n/locale'

export interface PageSeo {
  locale: Locale
  htmlLang: string
  ogLocale: string
  ogLocaleAlternate: string[]
  title: string
  description: string
  /** Page that should not appear in search results (404) */
  noindex: boolean
  status: 200 | 404
  /** Absolute when VITE_SITE_URL is set, otherwise root-relative */
  canonical: string | null
  alternates: { hreflang: string; href: string }[]
  image: string
  imageAlt: string
  jsonLd: Record<string, unknown>
}

/** Every public page, without language prefix. Used for prerendering and the sitemap. */
export const publicPaths = (): string[] => [
  '/',
  '/services',
  ...services.map((s) => `/services/${s.slug}`),
  '/about',
  '/contact',
  '/privacy',
  '/terms',
]

const base = () => siteConfig.url
export const absoluteUrl = (path: string) => `${base()}${path}`

const ogImageFor = (locale: Locale) => (locale === 'en' ? '/og-image-en.jpg' : '/og-image.jpg')

function fillRegion(text: string, locale: Locale) {
  return text.replaceAll('{region}', pick(siteConfig.business.region, locale))
}

/* ---------------- Structured data (schema.org JSON-LD) ---------------- */

function organizationNode(locale: Locale) {
  const t = getDictionary(locale)
  const { email, phone } = siteConfig.contact
  const { address, areaServed } = siteConfig.business
  const socials = activeSocials().map((s) => s.url)
  const hasAddress = Boolean(address.street || address.city)

  return {
    '@type': 'ProfessionalService',
    '@id': absoluteUrl('/#organization'),
    name: siteConfig.name,
    url: absoluteUrl(localizePath('/', locale)),
    logo: absoluteUrl('/logo.png'),
    image: absoluteUrl(ogImageFor(locale)),
    description: fillRegion(t.meta.home.description, locale),
    slogan: `${t.common.taglineA} ${t.common.taglineB}`,
    knowsLanguage: ['sq', 'en'],
    areaServed: areaServed.map((name) => ({ '@type': 'Country', name })),
    ...(email && { email }),
    ...(phone && { telephone: phone.replace(/\s/g, '') }),
    ...(hasAddress && {
      address: {
        '@type': 'PostalAddress',
        ...(address.street && { streetAddress: address.street }),
        ...(address.city && { addressLocality: address.city }),
        ...(address.postalCode && { postalCode: address.postalCode }),
        addressCountry: address.country,
      },
    }),
    ...(socials.length > 0 && { sameAs: socials }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.servicesSection.title,
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: pick(s.content, locale).title, url: absoluteUrl(localizePath(`/services/${s.slug}`, locale)) },
      })),
    },
  }
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    url: absoluteUrl('/'),
    name: siteConfig.name,
    inLanguage: locales.map((l) => l.htmlLang),
    publisher: { '@id': absoluteUrl('/#organization') },
  }
}

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  }
}

/* ---------------- Page resolution ---------------- */

/** Resolves the SEO for any URL path (with or without the /en prefix). */
export function getSeo(pathname: string): PageSeo {
  const locale = localeFromPath(pathname)
  const t = getDictionary(locale)
  const neutral = stripLocale(pathname).replace(/\/+$/, '') || '/'
  const L = (p: string) => localizePath(p, locale)
  const home = { name: t.nav.home, path: L('/') }

  let title = ''
  let description = ''
  let found = true
  const graph: Record<string, unknown>[] = [organizationNode(locale), websiteNode()]
  let pageType = 'WebPage'

  const simple: Record<string, { title: string; description: string; type?: string; crumb?: string }> = {
    '/': { ...t.meta.home },
    '/services': { ...t.meta.services, type: 'CollectionPage', crumb: t.nav.services },
    '/about': { ...t.meta.about, type: 'AboutPage', crumb: t.nav.about },
    '/contact': { ...t.meta.contact, type: 'ContactPage', crumb: t.nav.contact },
    '/privacy': { ...t.meta.privacy, crumb: t.footer.privacy },
    '/terms': { ...t.meta.terms, crumb: t.footer.terms },
  }

  if (simple[neutral]) {
    const p = simple[neutral]
    title = p.title
    description = p.description
    pageType = p.type ?? 'WebPage'
    if (p.crumb) graph.push(breadcrumb([home, { name: p.crumb, path: L(neutral) }]))
  } else if (neutral.startsWith('/services/') && getService(neutral.slice('/services/'.length))) {
    const service = getService(neutral.slice('/services/'.length))!
    const c = pick(service.content, locale)
    title = c.seoTitle
    description = c.seoDescription
    graph.push({
      '@type': 'Service',
      '@id': absoluteUrl(`${L(neutral)}#service`),
      name: c.title,
      serviceType: c.title,
      description: c.seoDescription,
      url: absoluteUrl(L(neutral)),
      provider: { '@id': absoluteUrl('/#organization') },
      areaServed: siteConfig.business.areaServed.map((name) => ({ '@type': 'Country', name })),
    })
    graph.push(breadcrumb([home, { name: t.nav.services, path: L('/services') }, { name: c.title, path: L(neutral) }]))
  } else {
    found = false
    title = t.meta.notFound.title
    description = t.meta.notFound.description
  }

  title = fillRegion(title, locale)
  description = fillRegion(description, locale)
  const current = locales.find((l) => l.id === locale)!

  if (found) {
    graph.push({
      '@type': pageType,
      '@id': absoluteUrl(`${L(neutral)}#webpage`),
      url: absoluteUrl(L(neutral)),
      name: title,
      description,
      inLanguage: current.htmlLang,
      isPartOf: { '@id': absoluteUrl('/#website') },
      about: { '@id': absoluteUrl('/#organization') },
    })
  }

  return {
    locale,
    htmlLang: current.htmlLang,
    ogLocale: current.og,
    ogLocaleAlternate: locales.filter((l) => l.id !== locale).map((l) => l.og),
    title,
    description,
    noindex: !found,
    status: found ? 200 : 404,
    canonical: found ? absoluteUrl(L(neutral)) : null,
    alternates: found
      ? [
          ...locales.map((l) => ({ hreflang: l.htmlLang, href: absoluteUrl(localizePath(neutral, l.id)) })),
          { hreflang: 'x-default', href: absoluteUrl(neutral) },
        ]
      : [],
    image: absoluteUrl(ogImageFor(locale)),
    imageAlt: `${t.common.taglineA} ${t.common.taglineB} — WebLab`,
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  }
}

/* ---------------- Static <head> markup (used by the prerenderer) ---------------- */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function renderHeadTags(seo: PageSeo): string {
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    seo.canonical && `<link rel="canonical" href="${esc(seo.canonical)}" />`,
    ...seo.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="WebLab" />`,
    `<meta property="og:locale" content="${seo.ogLocale}" />`,
    ...seo.ogLocaleAlternate.map((l) => `<meta property="og:locale:alternate" content="${l}" />`),
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    seo.canonical && `<meta property="og:url" content="${esc(seo.canonical)}" />`,
    `<meta property="og:image" content="${esc(seo.image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(seo.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${esc(seo.image)}" />`,
    `<script type="application/ld+json" id="ld-json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}
