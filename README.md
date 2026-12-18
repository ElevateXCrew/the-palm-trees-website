# The Palm Trees — thepalmtrees.ae

A luxury, content-driven storefront for **The Palm Trees**, a Dubai nursery cultivating and curating date palms for the region's most discerning gardens, estates and landscapes. The site presents a shoppable collection of palms and landscape material with white-glove delivery and planting — from hand-selected nursery specimens to project quotes over WhatsApp.

> **Tagline:** Dubai's Finest Date Palms

---

## Table of contents

- [Overview](#overview)
- [Tech stack](#tech-stack)
- [Features](#features)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Quality gates](#quality-gates)
- [Content editing guide](#content-editing-guide)
- [Environment variables](#environment-variables)
- [Build & deploy](#build--deploy)
- [Notes](#notes)

---

## Overview

- **Type:** Single-page application with deep-linkable hash URLs (e.g. `#/products/date-palm-2`)
- **Pages:** 9 views — Home, Products, Product detail, Gallery, About, Blog, Article detail, Contact, Privacy — plus an in-app 404
- **Catalog:** 10 product detail pages (buy-box, pricing tables, galleries, WhatsApp quotes) + 6 classic date-palm variety pages
- **Content:** 27 gallery photographs across 3 categories, 4 long-form journal articles
- **Domain:** https://www.thepalmtrees.ae

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js **16** (App Router, `output: "standalone"`) + React **19** |
| Language | TypeScript **5** (strict, `tsc --noEmit` clean) |
| Styling | Tailwind CSS **4** + design tokens (forest, moss, cream, sand, mist…) |
| UI kit | shadcn/ui on Radix UI primitives |
| Motion | Framer Motion — scroll reveals, masked image zooms, page transitions |
| Forms | React Hook Form + Zod, EmailJS delivery |
| Images | Pre-optimized **WebP** assets in `public/`, served as-is (`images.unoptimized`) |
| Tooling | ESLint 9, Bun/ npm, Prisma client scaffold for future data |

## Features

- **Hash SPA router** (`src/lib/router.ts`) — every page and product has a stable, shareable URL; per-route `<title>` and self-referencing canonical link are updated on navigation.
- **Code-split pages** — only Home loads on first paint; all other views arrive as lazy chunks behind a branded loading fallback.
- **Two product-page engines**
  - `PageProduct` — the six classic varieties (Medjool, Deglet Noor, Barhi, Khalas, Sukkari, Ajwa) with gallery, appearance, care and related-varieties sections.
  - `PageProductDetail` — the commercial collection (Date Palm Tree, Date Palm, Dry Date Trunk, Coconut Palm Tree/Plant, Olive, Pakistani & Spanish Washington, Wax, Bismarck) built from a **section system**: `pricing`, `quote`, `prose`, `image`, `pairs`, `checklist`, `cards`, `table`, `closing` — plus a buy-box with trunk-height chips, price selection and a WhatsApp enquiry button.
- **Collection page** — curated ordering, price tags, card grid and intro strip driven by one `COLLECTION_CARDS` array.
- **Gallery** — masonry grid with category tags, ratios (`tall` / `square` / `wide`) and a keyboard-navigable lightbox.
- **Journal** — featured story + article grid with related reading and an enquiry CTA.
- **Contact** — EmailJS-powered inquiry form with WhatsApp / phone / email / hours details.
- **Motion & accessibility** — `prefers-reduced-motion` respected everywhere; hover states, focus rings and semantic landmarks throughout.
- **Responsive-first tuning** — mobile typography scales, two-up card rows on small screens, spacing/rhythm passes on section gaps.

## Routes

| Hash URL | View |
| --- | --- |
| `#/` | Home |
| `#/products` | Collection grid |
| `#/products/<slug>` | Product detail (16 slugs) |
| `#/gallery` | Gallery + lightbox |
| `#/about` | About us |
| `#/blog` | Journal index |
| `#/blog/<slug>` | Article detail (4 slugs) |
| `#/contact` | Contact / inquiry |
| `#/privacy` | Privacy & terms |

Unknown slugs render a friendly in-app 404 with navigation shortcuts.

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx            # Root layout, fonts, metadata
│  └─ page.tsx              # Hash router, lazy pages, title/canonical handling
├─ components/
│  ├─ palm/                 # Site components
│  │  ├─ page-home.tsx      # Hero, marquee, slider, showcase, why-us, CTA
│  │  ├─ page-products.tsx  # COLLECTION_CARDS + grid
│  │  ├─ page-product.tsx   # Classic variety template
│  │  ├─ page-product-detail.tsx  # Section-engine + buy-box template
│  │  ├─ page-gallery.tsx / page-blog*.tsx / page-about.tsx
│  │  ├─ page-contact.tsx / page-privacy.tsx
│  │  ├─ navbar.tsx, footer.tsx, logo.tsx
│  │  ├─ product-slider.tsx, luxury-button.tsx, reveal.tsx
│  └─ ui/                   # shadcn/ui primitives
├─ lib/
│  ├─ site.ts               # Brand copy, IMAGES, SHOWCASE, PRODUCT, nav
│  ├─ products.ts           # Six classic varieties (rich product model)
│  ├─ product-details.ts    #10 commercial product detail pages
│  ├─ gallery.ts            # GALLERY items (src/alt/title/caption/category/ratio)
│  ├─ blog.ts               # Journal posts
│  ├─ router.ts             # parseHash / routeToHash / VIEW_TITLES
│  ├─ motion.ts             # EASE, fadeUp, heroStagger, viewport helpers
│  ├─ db.ts                 # Prisma client singleton (scaffold)
│  └─ utils.ts              # cn() = clsx + tailwind-merge
public/                     # WebP imagery, organized per product/folder
```

## Getting started

**Prerequisites:** Node 18+ (or Bun), npm/bun.

```bash
# install
npm install            # or: bun install

# dev server → http://localhost:3000
npm run dev

# production build (standalone output + static/public copy)
npm run build

# run standalone production server (Bun)
npm start
```

## Quality gates

Run these before every commit:

```bash
npx tsc --noEmit      # type-check — must be clean
npm run lint          # ESLint — baseline: 4 problems (3 errors, 1 warning)
```

The lint baseline includes a `react-hooks/set-state-in-effect` finding that exists in the original scaffold; keep the count at or below baseline — never introduce new issues.

Manual smoke test: `npm run dev`, then check `http://localhost:3000` responds and product/gallery images return `200`.

## Content editing guide

All copy and imagery are editable in **one place** — no component edits needed for content changes:

| What to change | File |
| --- | --- |
| Brand, contact details, hero/showcase copy, nav | `src/lib/site.ts` |
| Collection card order, names, tags, short text | `src/lib/page-products.tsx` → `COLLECTION_CARDS` (in components) |
| Product detail pages, pricing tables, WhatsApp text | `src/lib/product-details.ts` |
| Classic variety pages (Medjool … Ajwa) | `src/lib/products.ts` |
| Gallery photos & captions | `src/lib/gallery.ts` + files in `public/` |
| Blog articles | `src/lib/blog.ts` |
| Page titles / tab labels | `src/lib/router.ts` → `VIEW_TITLES` |

**Image conventions:** store originals as WebP under `public/<Product Name>/`. Convert new PNGs to WebP (e.g. with `sharp` or any converter), delete the PNGs, and reference paths with spaces URL-encoded when tested over HTTP.

## Environment variables

`.env` (client-safe keys only):

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...   # EmailJS → Email Services
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...  # EmailJS → Templates
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...   # EmailJS → Account Settings
```

Used by the contact form (`@emailjs/browser`). No secrets belong in `NEXT_PUBLIC_*`.

## Build & deploy

```bash
npm run build
# → .next/standalone (server) + copied static/ and public/
npm start
# → runs .next/standalone/server.js under NODE_ENV=production
```

- **Reverse proxy:** the included `Caddyfile` listens on **:81** and proxies to `localhost:3000` (supports `XTransformPort` query overrides).
- **Images:** `images.unoptimized: true` — assets are pre-optimized WebP served directly (keeps the bundle/host on free-tier limits).
- `typescript.ignoreBuildErrors` is set in `next.config.ts` for the scaffold; rely on `npx tsc --noEmit` as the real gate.

## Notes

- The router is hash-based by design so the whole site works as a static deploy with deep links — no server rewrites required.
- Canonical URLs are updated per view (`SITE.url` + hash) for basic SEO hygiene on the SPA.
- `reactStrictMode` is off and dev logs live in `dev.log` / `dev-server.log`.
- Contact details in `site.ts` are placeholders — replace with the client's real data before launch.
