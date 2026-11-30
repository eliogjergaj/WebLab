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
The official logo (`WebLab logo.jpg`) is processed by `scripts/brand-assets.mjs`: crop, resize, and an exact colour-to-alpha conversion for the transparent version (on white it is pixel-identical to the original). Favicons and the OG image are generated from it. If the logo changes:

```bash
node scripts/brand-assets.mjs "WebLab logo.jpg"
```

## Hosting
This is a single-page app. Routing fallbacks are included for Netlify (`public/_redirects`), Vercel (`vercel.json`) and Apache/cPanel (`public/.htaccess`).
