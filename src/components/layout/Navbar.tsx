import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Link, NavLink } from '../ui/LocaleLink'
import { useScrolled } from '../../hooks/useScrolled'
import { useT } from '../../i18n'
import { cn } from '../../lib'
import { routes } from '../../routes'
import { LanguageSwitch } from '../ui/LanguageSwitch'
import { Logo } from '../ui/Logo'
import { MobileMenu } from './MobileMenu'
import { useNavItems } from './navItems'

export function Navbar() {
  const t = useT()
  const items = useNavItems()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // close the mobile menu whenever the route changes (incl. browser back/forward)
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b bg-paper/95 backdrop-blur transition-colors duration-200',
          scrolled || open ? 'border-line' : 'border-transparent',
        )}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link to={routes.home} aria-label={t.common.homeAria} className="shrink-0">
            <Logo className="h-10" priority />
          </Link>

          <div className="hidden items-center md:flex">
            <nav aria-label={t.nav.mainLabel}>
              <ul className="flex items-center gap-8">
                {items.map((it) => (
                  <li key={it.to}>
                    <NavLink
                      to={it.to}
                      className={({ isActive }) =>
                        cn(
                          'border-b-2 py-1.5 text-[0.98rem] transition-colors',
                          isActive ? 'border-accent text-ink' : 'border-transparent text-ink/75 hover:text-ink',
                        )
                      }
                    >
                      {it.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <span aria-hidden className="mx-8 h-10 w-px bg-line" />
            <LanguageSwitch />
            <span aria-hidden className="mx-8 h-10 w-px bg-line" />
            <Link to={routes.contact} className="font-semibold underline decoration-1 underline-offset-[6px] hover:decoration-accent">
              {t.nav.cta}
            </Link>
          </div>

          <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.common.close : t.common.menu}
            className="-mr-2 grid size-11 place-items-center"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
          </div>
        </div>
      </header>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </>
  )
}
