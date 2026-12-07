import { createContext, useContext } from 'react'
import type { Dictionary } from './sq'
import type { Locale } from './locale'

export interface I18nValue {
  locale: Locale
  t: Dictionary
  /** Prefix an internal path with the active language */
  path: (to: string) => string
}

export const I18nContext = createContext<I18nValue | null>(null)

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}

/** Shortcut: `const t = useT()` */
export const useT = () => useI18n().t
