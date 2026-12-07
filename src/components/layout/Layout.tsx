import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useDocumentSeo } from '../../hooks/useSeo'
import { stripLocale, useT } from '../../i18n'
import { routes } from '../../routes'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function Layout({ children }: { children: ReactNode }) {
  const t = useT()
  const { pathname } = useLocation()
  useDocumentSeo()
  // no "let's talk" block on the contact page itself
  const showCta = stripLocale(pathname) !== routes.contact

  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-ink px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {t.common.skipToContent}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer cta={showCta} />
    </>
  )
}
