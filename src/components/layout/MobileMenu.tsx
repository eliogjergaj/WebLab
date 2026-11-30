import { useEffect } from 'react'
import { NavLink } from '../ui/LocaleLink'
import { useT } from '../../i18n'
import { cn } from '../../lib'
import { routes } from '../../routes'
import { ButtonLink } from '../ui/Button'
import { useNavItems } from './navItems'

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const t = useT()
  const items = useNavItems()

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={t.common.menu} className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col overflow-y-auto bg-paper px-5 pb-8 md:hidden">
      <nav aria-label={t.nav.mainLabel}>
        <ul>
          {[{ to: routes.home, label: t.nav.home }, ...items].map((it) => (
            <li key={it.to} className="border-b border-line">
              <NavLink
                to={it.to}
                end={it.to === routes.home}
                onClick={onClose}
                className={({ isActive }) => cn('block py-5 font-display text-2xl font-medium', isActive ? 'text-accent' : 'text-ink')}
              >
                {it.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto pt-10">
        <ButtonLink to={routes.contact} onClick={onClose} className="w-full">
          {t.nav.cta}
        </ButtonLink>
        <p className="mt-5 text-sm text-muted">{t.nav.mobileTagline}</p>
      </div>
    </div>
  )
}
