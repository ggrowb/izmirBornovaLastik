# Wow Maximalist Design Report — İzmir Lastik Yol Yardım

## Concept & World
- **World:** *"GECE OTOYOLU / MOBİL PİT-STOP"* — a 24/7 midnight İzmir highway pit-stop & mobile torque bay.
- **Motion Personality:** Mechanical-Snappy Precision (`power3.out`, `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Material Language:** Asphalt grain (`feTurbulence`), matte carbon rubber tread patterns, brushed-steel 1px calibration grids, industrial spec-sheet chalk (`#F2F1EC`), and diagonal-notched stamped tags (`#408267` sage + `#FF8A00` roadside beacon amber).
- **Honest Business Facts:** `İzmir Lastik Yol Yardım`, `0530 025 67 37`, `Kazımdirik, Üniversite Cd No:35100, 35030 Bornova/İzmir`, verified Plus Code `F683+W2 Bornova, İzmir` (`38.4673° N, 27.2025° E`), `7/24 Açık`, `5,0 ★` Google rating (`3` reviews), and Sebati Besler's real review + owner reply. Zero invented stats, reviews, or fake "live" telemetry.

## Signature Moment
- **6-Layer Pit-Stop Hero (`HeroCarousel.astro`):**
  - Paints immediately on frame 1 with **zero preloader/intro delay**.
  - Persistent `0530 025 67 37` click-to-call and `WHATSAPP` buttons visible and tappable from frame 1 and throughout scrolling on desktop (`Header.astro`) and mobile (`Header.astro` + `FloatingActions.astro` bottom dock).
  - **Interactive Sculpted 5-Spoke Forged Alloy Wheel (`#wheel-svg`):** Scroll-scrubbed rotation via GSAP ScrollTrigger, desktop pointer 3D tilt + directional headlight cone, sequential 5-lug amber torque lock on emergency phone CTA hover/focus, and upright top/bottom sidewall arcs.
  - Tactile 4-service switcher (`2×2` grid on mobile) with WCAG 2.2.2 Pause/Play control (`#hero-pause`).

## Set Pieces Implemented
1. **Counter-Rotating Highway Proof Ticker (`HighwayTicker.astro`):** Opposing dark district marquee + amber capability strip, pausing on hover and disabled under `prefers-reduced-motion`.
2. **Quick 5-Service Rail + Pinned "Gece Müdahale" Story Run (`QuickServicesStrip.astro`):** Desktop GSAP ScrollTrigger pinned 4-beat scrub (`01 KONUM → 02 EKİP → 03 MÜDAHALE → 04 DEVAM`) with click/tap fallback and clean stacked mobile layout.
3. **Sticky Stacking Spec-Sheet Cards (`ServicesShowcase.astro`):** Industrial chalk mood (`#F2F1EC`) with desktop sticky card stacking, diagonal-notched badges, and direct call + detail actions.
4. **Kinetic Manifesto + Stamped Dispatch-Ticket Proof (`ManifestoProof.astro`):** Scroll-scrubbed word-by-word contrast fill paired with a tilted workshop dispatch card featuring Sebati Besler's real 5,0★ Google review.
5. **Roadside Beacon CTA Finale + Architectural Footer (`ParallaxCtaBanner.astro`, `Footer.astro`):** Compositor-only CSS Scroll-Driven Parallax (`view-timeline`) flowing into a pure-black 3-column footer with an oversized `İZMİR LASTİK` wordmark.

## Libraries Added
- `gsap` (`^3.15.x` / `ScrollTrigger`)
- `lenis` (`^1.3.x`, desktop fine-pointer only; disabled on touch mobile and `prefers-reduced-motion: reduce`)

## Visual Iteration Summary (3 Iterations)
- **Iteration 1:** Built 6-layer hero + 5 set pieces. Identified 2.67 MB uncompressed JPEGs, overly dark hero scrim, wireframe wheel spokes, orphan wrapping on wheel-rig labels, redundant desktop floating WhatsApp button, and 3-row mobile slide tabs.
- **Iteration 2:** Converted all 4 editorial photos to optimized `.webp` (`2.67 MB → 311 KB`, **-88.3%**), sculpted solid metallic 5-spoke alloy wheel with drilled rotor + amber caliper, lifted hero & CTA photo visibility, removed redundant desktop floating WhatsApp button, switched mobile tabs to a `2×2` grid, and eliminated label wrapping.
- **Iteration 3:** Reversed bottom tire sidewall `<textPath>` so `BORNOVA • 0530 025 67 37` reads upright, upgraded `.wheel-rig` to matte-carbon backing for strong figure-ground separation, fixed `[hidden]` rule on `#hero-pause` SVG icons and `.btn svg` `flex-shrink: 0`, increased mobile hero bottom padding so `MERKEZ ADRES` clears the bottom dock, and added `scroll-margin-top: 84px`.

## Archived Screenshots
- Desktop `1440×900` (Iteration 3): `docs/wow/shots/desktop-1440x900-iter3.png`
- Mobile `390×844` (Iteration 3): `docs/wow/shots/mobile-390x844-iter3.png`
