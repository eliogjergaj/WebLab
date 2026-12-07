import { Link, useLocation } from 'react-router-dom'
import { locales, localizePath, stripLocale, useI18n } from '../../i18n'
import { useHydrated } from '../../hooks/useHydrated'
import { cn } from '../../lib'

/** Shqip / English switch — keeps the visitor on the same page. Albanian first. */
export function LanguageSwitch({ className, full }: { className?: string; full?: boolean }) {
  const { locale, t } = useI18n()
  const { pathname, search, hash } = useLocation()
  const base = stripLocale(pathname)
  // the prerendered HTML has no query string; add it once the app is running
  const extra = useHydrated() ? `${search}${hash}` : ''

  return (
    <nav aria-label={t.common.language} className={cn('flex items-center gap-4', className)}>
      {locales.map((l) => {
        const active = l.id === locale
        return (
          <Link
            key={l.id}
            to={`${localizePath(base, l.id)}${extra}`}
            hrefLang={l.htmlLang}
            lang={l.htmlLang}
            aria-current={active ? 'true' : undefined}
            className={cn(
              'border-b-2 py-1 text-[0.95rem] transition-colors',
              active ? 'border-ink font-semibold text-ink' : 'border-transparent text-ink/65 hover:text-ink',
            )}
          >
            {full ? l.label : <><span className="sm:hidden">{l.short}</span><span className="hidden sm:inline">{l.label}</span></>}
          </Link>
        )
      })}
    </nav>
  )
}
