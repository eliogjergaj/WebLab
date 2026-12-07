import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getSeo, type PageSeo } from '../seo'

function meta(attr: 'name' | 'property', key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (content === null) return el?.remove()
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function applySeo(seo: PageSeo) {
  document.title = seo.title
  document.documentElement.lang = seo.htmlLang
  meta('name', 'description', seo.description)
  meta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
  meta('property', 'og:locale', seo.ogLocale)
  document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((e) => e.remove())
  for (const l of seo.ogLocaleAlternate) {
    const m = document.createElement('meta')
    m.setAttribute('property', 'og:locale:alternate')
    m.setAttribute('content', l)
    document.head.appendChild(m)
  }
  meta('property', 'og:title', seo.title)
  meta('property', 'og:description', seo.description)
  meta('property', 'og:url', seo.canonical)
  meta('property', 'og:image', seo.image)
  meta('property', 'og:image:alt', seo.imageAlt)
  meta('name', 'twitter:title', seo.title)
  meta('name', 'twitter:description', seo.description)
  meta('name', 'twitter:image', seo.image)

  // canonical + hreflang alternates
  document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((e) => e.remove())
  if (seo.canonical) {
    const c = document.createElement('link')
    c.rel = 'canonical'
    c.href = seo.canonical
    document.head.appendChild(c)
  }
  for (const a of seo.alternates) {
    const l = document.createElement('link')
    l.rel = 'alternate'
    l.hreflang = a.hreflang
    l.href = a.href
    document.head.appendChild(l)
  }

  // structured data
  let ld = document.getElementById('ld-json')
  if (!ld) {
    ld = document.createElement('script')
    ld.id = 'ld-json'
    ld.setAttribute('type', 'application/ld+json')
    document.head.appendChild(ld)
  }
  ld.textContent = JSON.stringify(seo.jsonLd)
}

/** Keeps <head> in sync with the current page and language (see src/seo.ts). */
export function useDocumentSeo() {
  const { pathname } = useLocation()
  useEffect(() => applySeo(getSeo(pathname)), [pathname])
}
