# Design System Specification — Pure Black Editorial

## 1. Color Palette & Design Tokens
```css
:root {
  /* Canvas Backgrounds */
  --bg-color: #000000;         /* Pure pitch black primary canvas */
  --surface-1: #0A0A0C;        /* Card & deep container background */
  --surface-2: #141416;        /* Elevated panels, modals, dropdowns */
  --surface-3: #18181B;        /* Highlighted interactive elements */

  /* Text & Foreground */
  --text-primary: #F4F4F5;     /* High-contrast off-white headline/body */
  --text-muted: #A1A1AA;       /* Secondary details, descriptions */
  --text-subtle: #71717A;      /* Footnotes, timestamps, meta markers */

  /* Borders & Dividers */
  --border-subtle: #27272A;    /* Subtle division lines (1px) */
  --border-focus: #FFFFFF;     /* High-contrast accessible focus ring */
  --border-active: #3F3F46;    /* Hover & active border state */
}
```

---

## 2. Typography Foundation
- **Font Stack**:
  - `font-sans`: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
  - `font-display`: `'Syne', 'Cinzel', system-ui, sans-serif` (to be stylized in Task 02)
- **Typographic Scale**:
  - `Display / Hero Title`: 4.5rem - 7rem (72px - 112px), `font-black`, uppercase, tracking tight (`-0.03em`), line height `0.95`.
  - `Section Headline (H2)`: 2.25rem - 3.5rem (36px - 56px), `font-bold`, uppercase, tracking tight (`-0.02em`).
  - `Project Title (H3)`: 1.25rem - 1.75rem (20px - 28px), `font-bold`, uppercase.
  - `Meta Label`: 0.75rem (12px), `font-medium`, uppercase, tracking widest (`0.15em`).
  - `Body Copy`: 0.875rem - 1rem (14px - 16px), regular/light, line height `1.6`.

---

## 3. Spacing & Grid Scale
- **Base Unit**: 4px (`--space-unit: 0.25rem`).
- **Container**: Max width `1440px` (`.site-container`), horizontal padding `clamp(1rem, 4vw, 3rem)`.
- **Vertical Section Rhythm**:
  - Hero: `85vh` minimum height.
  - Major Sections: `py-24` (6rem / 96px).
  - Component Separation: `gap-8` (2rem / 32px) to `gap-12` (3rem / 48px).

---

## 4. Components Foundation
- **Buttons**:
  - *Primary*: Background `#F4F4F5`, Text `#000000`, `font-semibold`, uppercase, tracking-wider, subtle hover brightness transition.
  - *Secondary / Outline*: Border `1px solid #27272A`, Background transparent, Text `#F4F4F5`, hover `bg-surface-100`.
- **Badges & Tags**:
  - Rounded-full, border `1px solid #27272A`, background `rgba(24, 24, 27, 0.6)`, text `0.75rem` uppercase.
- **Card Containers**:
  - Pure black background with subtle `1px solid #27272A` borders, zero box-shadows, sharp or minimal (2px) radius.

---

## 5. Motion & Animation Principles
- **Inertial Smooth Scrolling**: Handled globally via Lenis (duration `1.2s`, exponential easing).
- **GSAP Timelines**: Used for entrance choreography (hero titles, video masks, stagger reveals).
- **Reduced Motion**: All animations disabled when `prefers-reduced-motion: reduce` is matched in the browser.

---

## 6. Accessibility
- All interactive links and buttons have clear, high-contrast `:focus-visible` outlines.
- Skip-to-content anchor provided on all pages.
- ARIA labels on all iconography and icon-only triggers.
