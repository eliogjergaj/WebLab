import { en } from './en'
import { sq, type Dictionary } from './sq'

/**
 * Languages and URL helpers (no React here, so it can also run at build time).
 * - Albanian is the primary language and lives at the root URL ( / , /services … ).
 * - English lives under the /en prefix ( /en , /en/services … ).
 */
export type Locale = 'sq' | 'en'
export const defaultLocale: Locale = 'sq'

/** Order shown in the language switcher — Albanian first. */
export const locales: { id: Locale; label: string; short: string; htmlLang: string; og: string }[] = [
  { id: 'sq', label: 'Shqip', short: 'SQ', htmlLang: 'sq', og: 'sq_AL' },
  { id: 'en', label: 'English', short: 'EN', htmlLang: 'en', og: 'en_US' },
]

const dictionaries: Record<Locale, Dictionary> = { sq, en }
export const getDictionary = (locale: Locale) => dictionaries[locale]

/** Content that can exist in several languages; Albanian is required. */
export type Localized<T> = { sq: T } & Partial<Record<Exclude<Locale, 'sq'>, T>>

export const pick = <T,>(value: Localized<T>, locale: Locale): T => value[locale] ?? value.sq

export const localeFromPath = (pathname: string): Locale => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'sq')

/** '/en/services' → '/services' */
export const stripLocale = (pathname: string) => (localeFromPath(pathname) === 'en' ? pathname.slice(3) || '/' : pathname)

/** '/services' + 'en' → '/en/services'. Leaves external, hash and already-prefixed links alone. */
export function localizePath(to: string, locale: Locale) {
  if (locale === defaultLocale || !to.startsWith('/') || localeFromPath(to) === 'en') return to
  return to === '/' ? '/en' : to.startsWith('/?') || to.startsWith('/#') ? `/en${to.slice(1)}` : `/en${to}`
}
