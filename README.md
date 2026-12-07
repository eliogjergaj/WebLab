# WebLab — website

Official website for **WebLab**, a digital agency. Built with React, TypeScript, Vite, Tailwind CSS v4 and Lucide icons. Minimal design: Inter Tight + Archivo, paper-grey/white surfaces, navy text, one blue accent. The site is bilingual: **Albanian (primary)** at `/` and **English** at `/en`. The Shqip / English switch in the header keeps the visitor on the same page.

## Running locally

```bash
npm install
npm run dev       # development server
npm run build     # production build in /dist
npm run preview   # preview the production build
```

## What you need to configure

| What | Where |
|---|---|
| Email, phone, WhatsApp, location, hours | `src/config/site.ts` → `contact` |
| Social profiles (Instagram, Facebook…) | `src/config/site.ts` → `social` |
| Where the contact form is sent | `.env` → `VITE_FORM_ENDPOINT` (see `.env.example`) |
| Public site URL (canonical/OG) | `.env` → `VITE_SITE_URL` |
| Legal pages date | `src/config/site.ts` → `legal.lastUpdated` |

Empty fields are **hidden** on the site. No fake data is shown.

### Contact form
The form sends JSON (POST) to `VITE_FORM_ENDPOINT`. It works out of the box with **Formspree** (`https://formspree.io/f/xxxx`), Getform, Basin or your own backend.
If the endpoint is not set, the form validates normally but tells the visitor clearly that online sending is not active yet (and offers email if an email is configured). It never pretends a message was sent.

## Content

- **All UI text:** `src/i18n/sq.ts` (Albanian) and `src/i18n/en.ts` (English)
- **Services (4 services + detail pages):** `src/data/services.ts`

### Portfolio
The "Our Work" section has been removed for now. When real projects are ready, a new page can be added under `src/pages/` with a route in `src/App.tsx` and `src/routes.ts`.

## Languages
- Albanian UI text: `src/i18n/sq.ts` · English: `src/i18n/en.ts` (TypeScript enforces the same structure, so a missing translation shows up as a build error).
- Services: Albanian in `src/data/services.ts`, English in `src/data/services.en.ts`.
- URLs: `/services` → `/en/services`. Each page sets `lang`, `og:locale` and `hreflang` alternates for SEO.
- Form submissions include a `language` field (`sq` / `en`), so you know which language to reply in.

## Logo
The official logo (`WebLab logo.jpg`) is processed by `scripts/brand-assets.mjs`: crop, resize, and an exact colour-to-alpha conversion for the transparent version (on white it is pixel-identical to the original). Favicons and `public/logo.png` are generated from it (the social preview images are designed separately). If the logo changes:

```bash
node scripts/brand-assets.mjs "WebLab logo.jpg"
```

## SEO & how the build works
`npm run build` does more than bundle the app:

1. `vite build`: the browser bundle.
2. `vite build --ssr src/entry-server.tsx`: a build-time renderer.
3. `scripts/prerender.mjs`: writes **one complete static HTML file per page and language** (20 pages), each with its own title, description, canonical, `hreflang`, Open Graph tags and schema.org JSON-LD, plus `404.html`, `en/404.html`, `sitemap.xml` and `robots.txt`.

Search engines and social networks therefore see the real content without running JavaScript. In the browser React takes over (hydration) and navigation stays instant.

- Page titles/descriptions: `src/i18n/sq.ts` / `en.ts` → `meta`, and `seoTitle` / `seoDescription` per service.
- Business details for Google (region in titles, address, areas served): `src/config/site.ts` → `business`.
- All head tags and structured data come from `src/seo.ts`.
- **`VITE_SITE_URL` must be set** in the hosting settings, otherwise the build warns and skips the sitemap.
- Social preview images: `public/og-image.jpg` (sq) and `public/og-image-en.jpg` (en), 1200×630.

## Hosting
The site is hosted on **Cloudflare Workers** (static assets, no server code). Configuration: `wrangler.jsonc`.

- `html_handling: drop-trailing-slash`: `/services` is served directly and `/services/` redirects to it, matching the canonical URLs.
- `not_found_handling: 404-page`: unknown addresses get `404.html` (or `en/404.html` under `/en`) with HTTP 404.
- `public/_headers`: long-term caching for `/assets/*` plus security headers.
- `public/.assetsignore`: keeps `.htaccess` out of the upload.
- `.node-version`: Node 22 for the build.

**Setup (once):** Cloudflare dashboard → Workers & Pages → Create → Import a repository → `eliogjergaj/WebLab`.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variables | `VITE_SITE_URL` = `https://your-domain`, `VITE_FORM_ENDPOINT` = your Formspree URL |

Important: these must be **build** variables (Vite writes them into the pages at build time), not runtime variables. Then Settings → Domains & Routes → add your custom domain (the domain's DNS must be on Cloudflare). Every push to `main` deploys automatically.

Local check: `npm run build && npx wrangler dev`.

Vercel (`vercel.json`) and Apache/cPanel (`public/.htaccess`) configurations are kept as alternatives.
