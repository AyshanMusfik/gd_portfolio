# Design System Specification — Pure Black Editorial

## 1. Color Palette & Design Tokens
```css
:root {
  /* Canvas Backgrounds */
  --bg-main: #000000;              /* Pure pitch black primary canvas */
  --surface-secondary: #0A0A0A;    /* Card & deep container background */
  --surface-elevated: #111111;     /* Elevated panels, modals, dropdowns */

  /* Text & Foreground */
  --text-primary: #F5F5F5;         /* High-contrast off-white headline/body */
  --text-secondary: #929292;       /* Secondary details, supporting copy */
  --text-muted: #666666;           /* Footnotes, timestamps, meta markers */

  /* Accent Highlight (Used Sparingly) */
  --accent-color: #C6FF00;         /* Acid lime accent for availability, active states & micro-details */

  /* Borders & Dividers */
  --border-subtle: rgba(255, 255, 255, 0.10);       /* Subtle 1px boundary lines */
  --border-subtle-hover: rgba(255, 255, 255, 0.25); /* Active / hover border state */
}
```

---

## 2. Typography Foundation
- **Font Stack**:
  - `font-display`: `'Space Grotesk', system-ui, -apple-system, sans-serif` — Used for all headings, display titles, and wordmarks.
  - `font-sans`: `'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` — Used for body copy, meta labels, and interactive UI controls.
- **Fluid Scales with `clamp()`**:
  - `--font-hero`: `clamp(2.75rem, 6.2vw, 6.25rem)` (44px - 100px), line-height `0.94`, tracking `-0.035em`, uppercase bold.
  - `--font-hero-lead`: `clamp(0.9375rem, 1.4vw, 1.25rem)` (15px - 20px), line-height `1.55`.
  - `--font-h1`: `clamp(2.25rem, 4.5vw, 4rem)`.
  - `--font-h2`: `clamp(1.75rem, 3.2vw, 2.75rem)`.
  - `--font-h3`: `clamp(1.25rem, 2vw, 1.75rem)`.
  - `--font-body`: `clamp(0.875rem, 1.05vw, 1rem)`.
  - `--font-caption`: `clamp(0.75rem, 0.85vw, 0.8125rem)`.

---

## 3. Spacing & Grid Scale
- **Container**: Max width `1600px` (`.site-container`), horizontal padding `clamp(1.25rem, 4vw, 3.5rem)`.
- **Viewport Rhythm**:
  - Hero Section: `min-h-[100svh]` (full viewport height).
  - Services Marquee: `py-5`, infinite horizontal marquee.
  - General section spacing: `pt-28 pb-12` to `py-24`.

---

## 4. Components Specification
### A. Navbar
- Sticky top positioning with transparent background over the hero, transitioning to `bg-black/90 backdrop-blur-md border-b border-white/10` when scrolled (>40px).
- Left: Wordmark with accent dot (`#C6FF00`).
- Right: Navigation links with hover underline reveal, plus distinctive "Let's Talk" button with directional arrow (`ArrowUpRight`).
- Mobile: Smooth full-screen drawer overlay with indexed numbering (`01`, `02`, `03`).

### B. HeroSection
- **5-Layer Architecture**:
  1. *Layer 1*: Pitch black canvas (`#000000`).
  2. *Layer 2*: Full-width cinematic character video — `absolute inset-0 w-full h-full`, `object-fit: contain`, `object-position: center right`. Preserves original 16:9 composition. Black letterbox edges blend naturally into the page background. No `width` column constraint — the full viewport width is used.
  3. *Layer 3*: Minimal directional vignettes. Desktop: left-side gradient (58% wide, `#000 → transparent`) protecting typography without darkening the right-side character. Bottom & top fades for natural blending. Mobile: moderate top-to-bottom overlay. All vignettes are `z-10` within the absolute layer.
  4. *Layer 4*: Flex-column layout (`z-20`). Navbar spacer → `flex-1 justify-center` content column → shrink-0 bottom controls. Max content width `max-w-xl lg:max-w-2xl`. Typography uses `clamp()` inline styles for tight viewport control.
  5. *Layer 5*: Bottom controls strip with `clamp` padding. Left: bouncing scroll dot + label. Right: Replay button + 3-state Sound toggle.

- **Section height**: `height: 100svh` (not `min-height`) with `minHeight: 580px` floor. Guarantees all controls fit at 1280×720 without scroll.

- **Primary CTA**: Inline `backgroundColor: '#C6FF00', color: '#000000'` — cannot be overridden by Tailwind class resolution conflicts. `ArrowUpRight` icon (diagonal). GSAP sets `opacity: 0` explicitly before animating in to prevent FOUC.

- **Sound System** (3-state):
  - `'on'` — video unmuted, waveform animated, button shows "SOUND ON" in accent colour.
  - `'off'` — video muted, button shows "SOUND OFF".
  - `'blocked'` — user wants sound but browser blocked unmuted autoplay; button shows "ENABLE SOUND"; resolved on first user click/keydown.
  - Preference persisted in `localStorage` under key `hero_sound_preference`. First visit defaults to `'on'`.
  - Autoplay strategy: attempt unmuted → fall back to muted silently.
  - First-interaction listener (once, passive) enables audio without restarting video.

### C. Services Marquee
- Horizontal marquee immediately below hero with thin `border-y border-white/10`.
- Continuous smooth scroll at 32s per cycle, pauses on hover, with minimal geometric star separator (`✦`).
- Accessibility: screen-reader hidden duplicate track (`aria-hidden="true"`); static scrollable fallback for reduced-motion users.

---

## 5. Animation Conventions (GSAP)
- **Entrance Timeline**:
  - Timeline starts with fast 0.15s initial offset.
  - Line-by-line headline reveal with `yPercent: 110` to `0`, `ease: "power4.out"`.
  - Total sequence completes within ~1.2s to 1.5s (no artificial long loading screens).
- **Reduced Motion**:
  - Checked via `window.matchMedia('(prefers-reduced-motion: reduce)')`.
  - GSAP animations skipped immediately (`gsap.set(..., { opacity: 1, y: 0 })`).
  - Marquee animation stopped, rendered as static accessible row.
