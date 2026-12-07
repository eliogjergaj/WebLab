import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { I18nProvider } from './i18n'
import Home from './pages/Home'

const Services = lazy(() => import('./pages/Services'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Scroll to top on page change, or to #hash targets. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }
    let tries = 0
    const tryScroll = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (tries++ < 20) setTimeout(tryScroll, 60)
    }
    tryScroll()
  }, [pathname, hash])
  return null
}

/** The whole site. The router is supplied by main.tsx (browser) or entry-server.tsx (build-time prerender). */
export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])
  return (
    <I18nProvider>
      <ScrollManager />
      <Layout>
        <Suspense fallback={<div className="min-h-[100svh]" aria-busy="true" />}>
          <Routes>
            {/* Albanian (default) at the root, English under /en */}
            {['', '/en'].map((p) => (
              <Route key={p || 'sq'} path={p || '/'}>
                <Route index element={<Home />} />
                <Route path="services" element={<Services />} />
                <Route path="services/:slug" element={<ServiceDetail />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route path="privacy" element={<Legal kind="privacy" />} />
                <Route path="terms" element={<Legal kind="terms" />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            ))}
          </Routes>
        </Suspense>
      </Layout>
    </I18nProvider>
  )
}
