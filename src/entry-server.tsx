/**
 * Build-time entry: renders a page to static HTML (see scripts/prerender.mjs).
 * Not shipped to the browser.
 */
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { getSeo, publicPaths, renderHeadTags, absoluteUrl } from './seo'
export { locales, localizePath } from './i18n/locale'
export { siteConfig } from './config/site'

const renderOnce = async (url: string) => {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // never split large sections into hidden, script-revealed chunks
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  )
  return new Response(prelude).text()
}

const warmed = new Set<string>()

export async function render(url: string): Promise<string> {
  // Pages are code-split with React.lazy. The first render loads the page's
  // module; the second then renders it inline (no streamed, hidden
  // placeholder), so crawlers and no-JS visitors get the full content.
  if (!warmed.has(url)) {
    await renderOnce(url)
    warmed.add(url)
  }
  const html = await renderOnce(url)
  if (html.includes('<!--$?-->')) throw new Error(`prerender: ${url} still has an unresolved Suspense boundary`)
  return html
}
