# Ember & Jade · 焰玉

A **premium, reservation-led Chinese restaurant website** built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** — ready for **Vercel**.

**Vibe:** *Noir Luxe meets contemporary Chinoiserie.* Cinematic, editorial, restrained. Full-viewport atmospheric video hero, massive high-contrast serif, museum pacing, broken-grid overlaps, sharp 0px corners, warm-red **lacquer** + aged-**gold** accents used sparingly, bilingual **English + Chinese** typography, and motion that respects `prefers-reduced-motion`.

> The attached `chinese.mp4` is used as the hero video. It has been re-encoded (web-optimized, audio stripped, faststart) to `public/hero.mp4`, with a poster fallback at `public/hero-poster.jpg`, and the original clip preserved at `public/chinese.mp4`.

---

## Features

- **Cinematic video hero** — full-viewport, muted, looped, `playsinline`, dark scrim, staggered serif reveal (`Fire. Craft. Ritual.` + Chinese), single gold **Reserve a Table** ghost CTA, minimal gold scroll indicator, poster + `prefers-reduced-motion` fallback, **poster swap on slow connections / save-data**, `preload="metadata"`.
- **Dual theme** — **dark mode is the default brand mode**; fully-designed **light mode** (not inverted). Smooth transitions, **`localStorage` persistence**, **system-preference** respect, no-flash blocking script, accessible toggle in header.
- **Typography** — **Cormorant Garamond** serif headings + **Inter** body (via `next/font/google`, self-hosted), system **Song-style serif** for Chinese, generous tracking, occasional **vertical (writing-mode) Chinese accents**. Bilingual EN + 中文 hierarchy.
- **Editorial layout** — massive negative space, **broken-grid overlap**, sharp corners, restrained **washi/paper noise** (SVG grain), kanji watermarks.
- **Scroll-triggered reveals** — fade-up + slow opacity, generous stagger, reduced-motion-safe.
- **Parallax gallery** strip + subtle image scale; full-screen **overlay nav** with staggered links; minimal **cinematic loading** (thin gold line + single character); **gold underline sweeps**, ghost-button fills, **menu-tab crossfades**; all motion gated behind `prefers-reduced-motion`.
- **CMS-driven bilingual menu** — never a PDF. Typed, CMS-ready source in `src/content/menu.json`; **Yum Cha | Dinner | Wine | Dessert**; dot-leader pricing; bilingual names + evocative copy; **tabbed** desktop + **accordion** mobile; keyboard navigation (arrow keys / Home / End); ARIA `tablist`/`tab`/`tabpanel`. Also exposed at `GET /api/menu` *(see note)* and trivially swapped for a headless CMS.
- **Section structure** (reservation-led): Cinematic Hero → Philosophy / Chef's Note (broken grid) → Signature Dishes → The Menu → The Room / Gallery → Private Dining & Events → Accolades & Press → Location & Hours (embedded map) → full-width Reservation CTA → refined Footer.
- **Private dining** block (Chef's Table / Golden Hall / Full Buyout) + events inquiry.
- **Reservations** — persistent header + **sticky mobile** "Reserve", full-width CTA *"Your table is waiting."*, and a built-in **reservation form** posting to `POST /api/reserve`. Configurable to forward to **OpenTable / SevenRooms / Resy**; external link via `RESTAURANT.reserveUrl`.
- **SEO** — `LocalBusiness`/`Restaurant` **JSON-LD**, full metadata + OpenGraph/Twitter, `metadataBase`, canonical, `viewport`, semantic HTML, generated `opengraph-image`, 404.
- **Accessibility** — WCAG AA contrast in both modes, skip link, `:focus-visible`, keyboard navigation, ARIA labels on tabs/gallery/dialogs, reduced-motion, `aria-live` form status, `sr-only`.
- **Performance** — optimized video (h264, no audio, faststart, `preload="metadata"`, poster), lazy-loaded assets, fast LCP, self-hosted fonts, no runtime dependencies beyond React/Next.
- **Mobile-first responsive** — first mobile screen surfaces **Menu / Hours / Reserve**; tabs → accordion; broken grids → single column; large touch targets; bottom reserve bar; overlay nav.

---

## Stack

- **Next.js 16.5** (App Router, Turbopack, Tailwind v4 integration, Cache Components)
- **React 19.3**
- **TypeScript 5**
- **Tailwind CSS v4.3** (CSS-first `@theme`, `@custom-variant dark`)
- **Vercel**-ready (`vercel.json`, `next/font`, route handlers, `next/og`)

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

Node **20+** recommended (project built on Node 22).

---

## Project structure

```
src/
  app/
    layout.tsx            # fonts, no-flash theme script, SEO metadata, providers
    page.tsx              # server component; sections + Restaurant JSON-LD
    globals.css           # design system: tokens, dual theme, motion, art
    not-found.tsx
    opengraph-image.tsx   # generated OG card
    api/reserve/route.ts  # reservation intake (POST)
  components/             # Hero, Navbar, MobileMenu, Menu, Gallery, Footer, …
  content/
    site.ts               # restaurant info, copy, nav, gallery, dishes
    menu.json             # CMS-ready bilingual menu
    menuTypes.ts
  hooks/usePrefersReducedMotion.ts
  lib/utils.ts
public/
  hero.mp4                # re-encoded atmospheric hero video
  hero-poster.jpg         # poster / reduced-motion fallback
  chinese.mp4             # original attached clip
  noise.svg               # washi / paper grain
```

---

## Content & CMS

All editable content is **data, not markup**:

- **Menu:** edit `src/content/menu.json`. Each category has `id`, bilingual `label`, `kicker`, `note`, and `items[]` (`name`, `description`, `price`, optional `badge`). **No code changes needed.**
- **Restaurant info / copy:** edit `src/content/site.ts` (name, Chinese name, tagline, chef note, hours, address, contact, private dining, accolades, gallery, signature dishes).
- **Hero video:** replace `public/hero.mp4` + `public/hero-poster.jpg`.

### Connect a headless CMS

`Menu` receives `categories` as props from a server component. Replace the `menu.json` import in `src/app/page.tsx` with a fetch from **Sanity / Contentful / Strapi / Payload / Vercel Blog** (or `GET /api/menu`). Field names already match the `MenuCategory` type; no component changes required. Keep bilingual `en`/`zh` fields.

### Reservations integration

`POST /api/reserve` validates and returns `{ ok: true, reference }`. **Production:** forward `body` to **OpenTable**, **SevenRooms**, **Resy**, or an email/webhook (e.g. `RESERVATION_WEBHOOK`), and/or store in your database. Header/sticky CTAs link to `#reserve`; set `RESTAURANT.reserveUrl` to your hosted booking page for external links.

---

## Deploy to Vercel

**1. Push to a Git repo** (GitHub / GitLab / Bitbucket).

**2a. Via CLI:**

```bash
npm i -g vercel
vercel login
vercel            # preview
vercel --prod     # production
```

**2b. Via dashboard:** New Project → import repo → Framework Preset **Next.js** → **Deploy**. `vercel.json` is included.

No environment variables are required for the demo. The app builds fully static (`/`) with one dynamic route (`/api/reserve`).

### Environment variables (optional)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (defaults to `https://emberandjade.com`). |
| `RESERVATION_WEBHOOK` | Forward reservations (OpenTable/SevenRooms/Resy/email webhook). |

---

## Notes

- **Imagery:** this deliverable ships **self-contained art-directed chiaroscuro panels** (CSS + SVG grain) so it builds and deploys with zero external image hosting, plus the real atmospheric **hero video**. Drop in your own low-key food/interior photography or connect a CMS image field without touching layout. *(Restaurant name, copy, address, phone, and contacts are fictional demo content.)*
- **Motion** always respects `prefers-reduced-motion`; reduced-motion also pauses the hero video and swaps to poster.
- **Both themes** are fully designed; dark is the default brand mode.
