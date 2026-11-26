# Project Context & Architecture Overview

## 1. Vision & Objectives
The goal of this project is to build an elite, cinematic, pure-black personal graphic designer portfolio website. The client is a multidisciplinary graphic designer and visual artist preparing for immediate high-stakes job applications and studio client acquisitions.

Key aesthetic and technical pillars:
- **Pure Black Identity**: Global canvas rooted in `#000000`, using layered dark surfaces (`#0A0A0A`, `#111111`) and subtle `rgba(255,255,255,0.10)` borders.
- **Selective Accent**: `#C6FF00` (Acid Lime) used sparingly for availability, active states, and micro-details.
- **Editorial Typography**: Space Grotesk for bold headlines/display wordmarks and Manrope for interfaces and body copy.
- **Cinematic Hero**: 5-layer composition integrating the custom character video (WebM/MP4) on the right, contrast vignettes, and line-by-line GSAP headline reveals on the left.
- **Controls & Accessibility**: Sound toggle with animated soundwave indicator, replay entrance control, scroll indicator, and WCAG-compliant keyboard focus indicators.
- **Services Marquee**: Seamless horizontal infinite loop separating disciplines with minimal stars (`✦`).

---

## 2. Technical Stack & Implementation Rationale
| Layer | Tool | Rationale |
|---|---|---|
| **Framework** | React 19 + TypeScript | Industry standard component model with strict type safety. |
| **Tooling** | Vite 6 | Sub-second HMR, optimized Rollup bundling, minimal footprint. |
| **CSS System** | Tailwind CSS v3.4 + PostCSS | Utility-first styling combined with CSS custom variables for design tokens. |
| **Motion** | GSAP 3 + @gsap/react | High-performance coordinated DOM entrance timelines without layout shift. |
| **Scroll** | Lenis v1.1 | Natural inertial scroll normalization with reduced-motion support. |
| **Routing** | React Router v7 (`react-router-dom`) | Declarative client-side routing with clean URL parameters. |
| **Typography** | Space Grotesk & Manrope | High-contrast editorial display combined with clean geometric grotesk. |
| **Icons** | Lucide React | Sharp, consistent, tree-shakeable SVG icons. |
| **Hosting** | Render Static Site | Global CDN edge delivery, automatic TLS, zero maintenance cost. |

---

## 3. Implementation Status
- [x] **Task 00**: Cinematic hero video generated externally by user.
- [x] **Task 01**: Project foundation (Vite, React 19, TypeScript, Tailwind, Lenis, routing, verification).
- [x] **Task 02**: Design system, responsive Navbar, 5-layer cinematic HeroSection, sound/replay controls, and Services Marquee. Completed desktop & mobile framing refinements and seamless audio unlock.
- [ ] **Task 03**: Advanced animations (GSAP enhancements, text reveal animations, page transitions).
- [x] **Task 04 / Work Page**: Immersive 2-row checkerboard editorial gallery at `/work`. 7 real projects from uploaded assets. `CheckerboardGallery` → `ProjectDetailModal` → `Lightbox` component architecture. Horizontal scroll (wheel/drag/touch/keys). Full-screen project detail + lightbox. Mobile vertical card layout. TIF → JPG asset conversion. All verification checks pass (tsc 0, eslint 0, build clean). **Awaiting user visual approval before GitHub push.**
- [ ] **Task 05**: About, skills, CV & contact.
- [ ] **Task 06**: Responsive design & optimization.
- [ ] **Task 07**: Final QA & documentation.
- [x] **GitHub Setup & Homepage Sync** (Task 08 partial): Remote configured, `main` branch tracking `origin/main`. Render deployment pending.

---

## 5. Git & Deployment Status

| Property | Value |
|---|---|
| **Remote** | `https://github.com/AyshanMusfik/gd_portfolio.git` |
| **Branch** | `main` (tracks `origin/main`) |
| **Latest Commit** | Synchronizing completed cinematic hero and responsive homepage |
| **Remote State** | In progress of pushing local changes |
| **Render Deploy** | ⏳ Pending — do not deploy until user requests |

---

## 4. Media Asset Paths & Detection

> [!NOTE]
> Assets were uploaded by the user during the asset integration session (commit `78f97db`).

### Currently Available (confirmed on disk)
| File | Path | Size | Notes |
|---|---|---|---|
| Hero video | `/assets/videos/hero-desktop.mp4` | 3.11 MB | Only source; H.264 MP4. |
| Poster (PNG) | `/assets/images/profile/hero-poster.png` | 1.37 MB | Active poster for video element. |
| Portrait | `/assets/images/profile/portrait.jpg` | 83 KB | Profile photo. |

### Not Yet Available (optional upgrades)
| File | Path | Purpose |
|---|---|---|
| WebM video | `/assets/videos/hero-desktop.webm` | VP9 codec, ~40% smaller. Add and set `desktopVideoWebm` in siteConfig.ts. |
| WebP poster | `/assets/images/profile/hero-poster.webp` | Smaller poster variant. |
| Mobile fallback | `/assets/images/profile/hero-mobile.webp` | Portrait-cropped mobile image. |

> [!NOTE]
> Original uploads had double extensions (`hero-poster.png.png`, `portrait.jpg.jpeg`). Normalized copies created. Originals preserved — do not delete.

### Configuration
All asset paths are centralized in [`src/data/siteConfig.ts`](../src/data/siteConfig.ts) under `heroMedia`. Setting a path to `''` safely disables that source element in the video tag.
