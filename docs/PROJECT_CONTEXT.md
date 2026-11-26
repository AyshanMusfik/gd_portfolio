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
- [x] **Task 02**: Design system, responsive Navbar, 5-layer cinematic HeroSection, sound/replay controls, and Services Marquee.
- [ ] **Task 03**: Advanced animations (GSAP enhancements, text reveal animations, page transitions).
- [ ] **Task 04**: Portfolio gallery & project details.
- [ ] **Task 05**: About, skills, CV & contact.
- [ ] **Task 06**: Responsive design & optimization.
- [ ] **Task 07**: Final QA & documentation.
- [ ] **Task 08**: GitHub & Render deployment.

---

## 4. Media Asset Paths & Detection
- `public/assets/videos/hero-desktop.webm`: Preferred high-efficiency WebM video.
- `public/assets/videos/hero-desktop.mp4`: MP4 fallback video.
- `public/assets/images/profile/hero-poster.webp`: Primary WebP poster fallback.
- `public/assets/images/profile/hero-poster.png`: PNG poster fallback.
- `public/assets/images/profile/hero-mobile.webp`: Mobile poster fallback.
*Note: HeroSection dynamically detects asset availability and provides an elegant dark fallback until the user places the files into the folders.*
