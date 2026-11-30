import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { en } from './en'
import { sq, type Dictionary } from './sq'

/**
 * Lightweight i18n layer.
 * - Albanian is the primary language and lives at the root URL ( / , /services … ).
 * - English lives under the /en prefix ( /en , /en/services … ).
 * - The active language is derived from the URL, so every page can be shared
 *   and indexed in either language.
 * - Localized data (services) uses `Localized<T>` and `pick()`.
 */
export type Locale = 'sq' | 'en'
export const defaultLocale: Locale = 'sq'

/** Order shown in the language switcher — Albanian first. */
export const locales: { id: Locale; label: string; short: string; htmlLang: string; og: string }[] = [
  { id: 'sq', label: 'Shqip', short: 'SQ', htmlLang: 'sq', og: 'sq_AL' },
  { id: 'en', label: 'English', short: 'EN', htmlLang: 'en', og: 'en_US' },
]

const dictionaries: Record<Locale, Dictionary> = { sq, en }

/** Content that can exist in several languages; Albanian is required. */
export type Localized<T> = { sq: T } & Partial<Record<Exclude<Locale, 'sq'>, T>>

export const pick = <T,>(value: Localized<T>, locale: Locale): T => value[locale] ?? value.sq

/* ---------------- URL helpers ---------------- */

export const localeFromPath = (pathname: string): Locale => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'sq')

/** '/en/services' → '/services' */
export const stripLocale = (pathname: string) => (localeFromPath(pathname) === 'en' ? pathname.slice(3) || '/' : pathname)

/** '/services' + 'en' → '/en/services'. Leaves external, hash and already-prefixed links alone. */
export function localizePath(to: string, locale: Locale) {
  if (locale === defaultLocale || !to.startsWith('/') || localeFromPath(to) === 'en') return to
  return to === '/' ? '/en' : to.startsWith('/?') || to.startsWith('/#') ? `/en${to.slice(1)}` : `/en${to}`
}

/* ---------------- Context ---------------- */

interface I18nValue {
  locale: Locale
  t: Dictionary
  /** Prefix an internal path with the active language */
  path: (to: string) => string
}

const I18nContext = createContext<I18nValue | null>(null)

/** Must be rendered inside the router. */
export function I18nProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const locale = localeFromPath(pathname)
  const value = useMemo<I18nValue>(() => ({ locale, t: dictionaries[locale], path: (to) => localizePath(to, locale) }), [locale])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}

/** Shortcut: `const t = useT()` */
export const useT = () => useI18n().t
