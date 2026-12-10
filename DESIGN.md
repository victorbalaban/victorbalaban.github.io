# DESIGN.md — Visual System & Scene Architecture

## Visual World

* **Atmosphere:** Warm afternoon sunlight on a limestone/sandstone street wall, dark weathered timber and matte charcoal steel 3-bay poster kiosk, lush overhanging green foliage, terracotta potted plants, and a paved stone sidewalk.
* **Materiality:** Real HTML/CSS poster compositions mounted inside physical glass-and-timber bays. Each poster has its own editorial layout—inspired by independent arts-centre street posters—while sharing one disciplined typographic and token system.

---

## Dual-Scene Coordinate Architecture

To guarantee that HTML poster content never drifts out of the physical frames across ultrawide (`21:9`), standard (`16:9`, `16:10`), tablet (`4:3`), or mobile (`9:19.5`) viewports:

1. **Desktop & Landscape Scene (`>= 900px` and landscape):**
   * An outer viewport container (`height: 100dvh`, `min-height: 600px`) fills the screen edge-to-edge.
   * A **locked-aspect stage** (`aspect-ratio: 16 / 9`, sized with `max(100%, calc(100dvh * 16 / 9))`) binds the photorealistic street background and the 3 poster overlay slots to the exact same coordinate space.
   * Each poster slot is positioned using exact percentage coordinates (`left`, `top`, `width`, `height`) matching its physical bay in the photograph.
2. **Mobile & Portrait Scene (`< 900px` or `orientation: portrait`):**
   * Switches to a **vertical 3-tier street wall** (`9:16` photorealistic street composition) where the 3 posters stack vertically inside the physical bays (`width: 130%` on portrait tablets, `180%` on narrow phones `< 600px` so poster copy stays `>= 12px`).
   * Preserves the same sunlit stone, timber/steel trim, and foliage language while giving every poster comfortable touch targets (`>= 44px`).

---

## Typography & Hierarchy

* **Display & Body:** `General Sans` (loaded via Fontshare), crisp tracking (`-0.03em` on display headings), balanced line wrapping (`text-wrap: balance`), used across headings, body copy, stack tags, and project URLs.
* **Poster Differentiation:**
  * **Poster 1 (Identity):** Warm translucent paper (`--color-poster-paper`) with a vermilion organic accent (`--color-poster-vermilion`), deep ink (`--color-ink`), one filled primary button (LinkedIn), and one quiet outlined button (GitHub).
  * **Poster 2 (Experience):** Cool stone/paper surface (`--color-poster-stone`) with structured hairline rules and scannable role descriptions.
  * **Poster 3 (Open-source & Stack):** Warm sand surface (`--color-poster-sand`) with a dark board header (`--color-board`), interactive project cards, and core engineering stack rows.

---

## Craft, Motion & Accessibility Floor

* **Tokens:** All colors, surfaces, radii, and fonts are declared in `:root` in `app/tokens.css`.
* **Focus & Keyboard:** Instant `:focus-visible` outlines (`2px solid var(--color-focus)`) on all links and buttons.
* **Reduced Motion:** `prefers-reduced-motion: reduce` disables all transitions and animations.
* **Overflow:** `overflow-x: clip` on `html` and `body`; never `100vw` horizontal bleed bugs.
* **No Fake Artifacts:** Zero invented metrics, quotes, or testimonials.
