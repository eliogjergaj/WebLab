import { useMemo, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { I18nContext, type I18nValue } from './context'
import { getDictionary, localeFromPath, localizePath } from './locale'

/** Derives the language from the URL. Must be rendered inside the router. */
export function I18nProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const locale = localeFromPath(pathname)
  const value = useMemo<I18nValue>(() => ({ locale, t: getDictionary(locale), path: (to) => localizePath(to, locale) }), [locale])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
