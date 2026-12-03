# Solutions Scouts — website

Bilingual (Arabic RTL + English) marketing site for Solutions Scouts. Next.js 15 App Router, TypeScript, static generation for every page.

## Setup

```bash
cd web
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

Requires Node 20+. TypeScript is pinned to v6 because Next 15 does not support TypeScript 7.

## Structure

```
app/
  [locale]/            every page, generated for /ar and /en
    layout.tsx         fonts, <html lang dir>, header, footer, modal, JSON-LD
    page.tsx           home (sections 7.1 to 7.11)
    services/ work/ process/ about/ contact/ privacy/
    opengraph-image.tsx  per-locale OG image (navy, symbol, slogan)
    not-found.tsx      localized 404
  api/contact/route.ts form endpoint (validation, rate limit, Turnstile, Resend, Supabase)
  sitemap.ts robots.ts icon.svg
  globals.css          the whole design system (tokens from the brand color system)
  fonts/               Poppins + IBM Plex Sans Arabic, self-hosted from the brand folder
components/
  sections/Home.tsx    home sections, reused on inner pages
  Motion.tsx           all motion behaviour, driven by data-attributes
  Header, Footer, ContactForm, ContactModal, Mockups (SVG/CSS product mockups), Logo, Icons
messages/en.json ar.json   every string on the site
lib/                   i18n, site config + flags, SEO helpers, contact schema
middleware.ts          locale detection (cookie, then Accept-Language) and redirects
public/brand/          logo/ and pattern/ files
```

## Editing copy

All text lives in `messages/en.json` and `messages/ar.json` (same keys in both). Change a string there and it updates everywhere.

## Contact details, flags and env vars

See `.env.example`. Until you set them, the site shows clearly marked placeholders (`CONTACT_EMAIL`, `WHATSAPP_NUMBER`, `ADDRESS`).

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, OG |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_ADDRESS_EN/AR` | Shown on contact page, footer, WhatsApp button |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `RESEND_API_KEY` | Where project briefs are emailed |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Spam protection (skipped when empty) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Optional: store leads in a `leads` table |
| `NEXT_PUBLIC_SHOW_STATS`, `NEXT_PUBLIC_SHOW_TESTIMONIALS` | Turn on only with real, confirmed content |

Supabase `leads` columns: `name, email, phone, company, need (text[]), budget, timeline, message, locale` plus `created_at default now()`.

## Swapping logos and screenshots

- The header, footer and favicon use the symbol paths from the master SVG (`components/Logo.tsx`). The files in `public/brand/logo/` (`logo-full-light.svg`, `logo-full-dark.svg`, `logo-symbol.svg`, `logo-mono.svg`) are the exported versions for other uses.
- Project mockups are drawn in code (`components/Mockups.tsx`). When real screenshots are approved, put them in `public/work/<slug>/` and replace `<ProjectMock>` and the gallery placeholders in `app/[locale]/work/[slug]/page.tsx` with `next/image`.
- Add a project: append an entry to `work.projects` in both message files.

## Deploy to Vercel

1. Import the repo, set the root directory to `web`.
2. Add the env vars above.
3. Deploy. Security headers (CSP, HSTS, etc.) come from `next.config.mjs`.
