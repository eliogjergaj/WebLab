import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '../config/site'
import { locales, localizePath, stripLocale, useI18n } from '../i18n'

interface SeoOptions {
  title?: string
  description?: string
  /** Use the title as-is (no " — WebLab" suffix) */
  rawTitle?: boolean
  image?: string
  noindex?: boolean
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string, hreflang?: string) {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(sel)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Sets title, description, Open Graph, canonical and hreflang alternates per page and language. */
export function useSeo({ title, description, rawTitle, image, noindex }: SeoOptions) {
  const { t, locale } = useI18n()
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = !title ? t.meta.defaultTitle : rawTitle ? title : `${title} — ${t.meta.siteTitleSuffix}`
    const desc = description ?? t.meta.defaultDescription
    const base = siteConfig.url || window.location.origin
    const current = locales.find((l) => l.id === locale)!
    const neutral = stripLocale(pathname)

    document.title = fullTitle
    document.documentElement.lang = current.htmlLang
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', `${base}${pathname}`)
    setMeta('property', 'og:image', `${base}${image ?? '/og-image.jpg'}`)
    setMeta('property', 'og:locale', current.og)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', desc)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    setLink('canonical', `${base}${pathname}`)
    for (const l of locales) setLink('alternate', `${base}${localizePath(neutral, l.id)}`, l.htmlLang)
    setLink('alternate', `${base}${neutral}`, 'x-default')
  }, [title, description, rawTitle, image, noindex, pathname, t, locale])
}
