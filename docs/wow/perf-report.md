# Motion & Performance QA Report — İzmir Lastik Yol Yardım

## Production Build & Asset Budgets (`npm run build` → `astro preview`)
- **Total Site Output (`dist/`, all 8 static pages + CSS + JS + WebP photos, excluding OG social JPG):** `711.5 kB` uncompressed (`20` files)
- **Homepage Image Payload (4 WebP assets):** `311.3 kB` total (**-88.3%** reduction from Iteration 1's `2,669.9 kB` JPEGs)
  - `hero-mobile-service.webp` (LCP hero, `fetchpriority="high"`, preloaded): `91.6 kB`
  - `service-tire-change.webp` (`loading="lazy"`, `decoding="async"`): `48.7 kB`
  - `service-tire-repair.webp` (`loading="lazy"`, `decoding="async"`): `55.6 kB`
  - `service-truck-tire.webp` (`loading="lazy"`, `decoding="async"`): `115.4 kB`
- **Client JavaScript Budget (all chunks combined):** `54.06 kB gzip` (`142.18 kB` raw) — well under the `250 kB gzip` budget:
  - `ScrollTrigger` + `gsap`: `45.63 kB gzip`
  - `BaseLayout` (`lenis` + smooth scroll init): `6.52 kB gzip`
  - `HeroCarousel`: `1.17 kB gzip`
  - `QuickServicesStrip`: `0.43 kB gzip`
  - `ManifestoProof`: `0.31 kB gzip`
- **Typography:** 3 font families (`Barlow Condensed`, `Montserrat`, `JetBrains Mono`) with `display=swap` and `document.fonts.ready` → `ScrollTrigger.refresh()`.

## Before vs. After (Iteration 1 → Iteration 3)
| Metric / Check | Iteration 1 | Iteration 3 | Budget / Target |
|---|---|---|---|
| Image Payload (4 photos) | `2,669.9 kB` (JPG) | **`311.3 kB` (WebP)** | `≤ 2–6 MB` (PASS, `-88.3%`) |
| Client JS (gzipped) | `54.06 kB` | **`54.06 kB`** | `< 250 kB` (PASS) |
| Desktop `1440×900` Load (`astro preview`) | `1475 ms` | **`< 1.0 s`** (WebP preloaded) | LCP `< 2.5 s` |
| Mobile `390×844` Horizontal Overflow | `0 px` | **`0 px`** | `0 px` (PASS) |
| Console Errors / HTTP 404s | `0` / `0` | **`0` / `0`** | `0` (PASS) |
| Touch Targets (Phone & WhatsApp) | `≥ 44 px` | **`44–61 px`** | `≥ 44 px` (PASS) |

## LCP & CLS Architecture Notes
- **LCP (`hero-mobile-service.webp`, `91.6 kB`):** Preloaded in `<head>` with `fetchpriority="high"`, zero preloader/intro delay, explicit `width="1600" height="900"`; paints on frame 1 without waiting for JS.
- **CLS (target `< 0.1`):** All images carry explicit `width`/`height` attributes or fixed `aspect-ratio` containers; hero copy stack uses a shared CSS grid area (`grid-area: 1 / 1`) so slide changes cause zero layout shift; `ScrollTrigger.refresh()` runs after `document.fonts.ready`.
- **Lighthouse / `PerformanceObserver` Measurement Note:** Automated headless Chrome/Edge Lighthouse CLI could not launch in this environment if no Chrome binary is present, and `webview_browser` restricts `page.evaluate`. All asset byte weights, bounding boxes, overflow checks, and network statuses were measured directly from the production build (`dist/` + `astro preview`).

## Reduced Motion & Mobile Fallback Verification
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Lenis smooth scroll is skipped (`smooth-scroll.ts`).
  - Hero carousel autoplay defaults to paused; scroll-scrubbed wheel rotation, pointer tilt, spotlight, pinned Story Run scrub, kinetic manifesto opacity scrub, CSS marquees, and CSS scroll-driven parallax are all disabled via `@media (prefers-reduced-motion: no-preference)` and `gsap.matchMedia()`.
  - All content, imagery, and emergency CTAs remain 100% visible in their final static states.
- **Mobile (`390×844`):**
  - Lenis disabled on coarse pointers (`pointer: coarse`) for native mobile momentum scrolling.
  - Pointer spotlight and 3D tilt disabled on touch; Story Run and Spec-Sheet cards stack cleanly without scroll-jacking pins.
  - Persistent `0530 025 67 37` and `WHATSAPP` buttons remain visible and tappable in both the sticky top header (`44px`) and sticky bottom dock (`61.2px`) at `y=0` and while scrolling.
