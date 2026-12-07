/**
 * Prerender: turns the built app into one static HTML file per page and language.
 * Runs after `vite build` (client) and `vite build --ssr` (server entry). See package.json → build.
 *
 *   dist/index.html, dist/services/index.html, dist/en/services/web-design/index.html …
 *   dist/404.html, dist/en/404.html        (served with HTTP 404 by the host)
 *   dist/sitemap.xml, dist/robots.txt
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, getSeo, publicPaths, renderHeadTags, locales, localizePath, siteConfig, absoluteUrl } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)

const template = await readFile(join(dist, 'index.html'), 'utf8')
for (const marker of ['<!--seo-->', '<!--/seo-->', '<div id="root"><!--app--></div>', '<html lang="sq">']) {
  if (!template.includes(marker)) throw new Error(`prerender: marker ${marker} missing in dist/index.html`)
}

/* Preload the code-split chunk of each page so it becomes interactive sooner */
const manifestPath = join(dist, '.vite', 'manifest.json')
const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, 'utf8')) : {}
const pageSource = (neutral) =>
  neutral === '/'
    ? null
    : neutral === '/services'
      ? 'src/pages/Services.tsx'
      : neutral.startsWith('/services/')
        ? 'src/pages/ServiceDetail.tsx'
        : neutral === '/about'
          ? 'src/pages/About.tsx'
          : neutral === '/contact'
            ? 'src/pages/Contact.tsx'
            : neutral === '/privacy' || neutral === '/terms'
              ? 'src/pages/Legal.tsx'
              : 'src/pages/NotFound.tsx'
const entryImports = new Set(['index.html', ...(manifest['index.html']?.imports ?? [])])
function preloadsFor(neutral) {
  const src = pageSource(neutral)
  if (!src || !manifest[src]) return ''
  const files = new Set()
  const walk = (key) => {
    const m = manifest[key]
    if (!m || entryImports.has(key)) return
    files.add(m.file)
    for (const imp of m.imports ?? []) walk(imp)
  }
  walk(src)
  return [...files].map((f) => `<link rel="modulepreload" href="/${f}" />`).join('\n    ')
}

async function writePage(url, outFile, neutral, extraAttr = '') {
  const [appHtml, seo] = [await render(url), getSeo(url)]
  const head = [renderHeadTags(seo), preloadsFor(neutral)].filter(Boolean).join('\n    ')
  const html = template
    .replace('<html lang="sq">', `<html lang="${seo.htmlLang}">`)
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head)
    .replace('<div id="root"><!--app--></div>', `<div id="root"${extraAttr}>${appHtml}</div>`)
  const file = join(dist, outFile)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  return seo
}

let count = 0
for (const neutral of publicPaths()) {
  for (const l of locales) {
    const url = localizePath(neutral, l.id)
    const out = url === '/' ? 'index.html' : `${url.slice(1)}/index.html`
    const seo = await writePage(url, out, neutral)
    if (seo.status !== 200) throw new Error(`prerender: ${url} resolved as ${seo.status}`)
    count++
  }
}
await writePage('/__not-found__', '404.html', '/__not-found__', ' data-page="404"')
await writePage('/en/__not-found__', 'en/404.html', '/__not-found__', ' data-page="404"')

/* sitemap.xml + robots.txt */
const base = siteConfig.url
const today = new Date().toISOString().slice(0, 10)
if (base) {
  const urls = publicPaths()
    .flatMap((neutral) =>
      locales.map((l) => {
        const loc = absoluteUrl(localizePath(neutral, l.id))
        const alts = [
          ...locales.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.htmlLang}" href="${absoluteUrl(localizePath(neutral, a.id))}" />`),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(neutral)}" />`,
        ].join('\n')
        return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n  </url>`
      }),
    )
    .join('\n')
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  )
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)
} else {
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n`)
  console.warn(
    '\n  ⚠  VITE_SITE_URL is not set: canonical/Open Graph URLs are relative and no sitemap.xml was written.\n' +
      '     Set it to your domain (e.g. https://weblab.al) in the hosting settings before publishing.\n',
  )
}

await rm(ssrDir, { recursive: true, force: true })
await rm(join(dist, '.vite'), { recursive: true, force: true })
console.log(`  ✓ prerendered ${count} pages + 2 × 404${base ? ' · sitemap.xml' : ''} · robots.txt`)
