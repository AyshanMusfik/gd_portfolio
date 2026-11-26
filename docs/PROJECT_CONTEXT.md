# Project Context & Architecture Overview

## 1. Vision & Objectives
The goal of this project is to build an elite, cinematic, pure-black personal graphic designer portfolio website. The client is a multidisciplinary graphic designer and visual artist preparing for immediate high-stakes job applications and studio client acquisitions.

Key aesthetic and technical pillars:
- **Pure Black Identity**: Global canvas rooted in `#000000`, using layered dark surfaces (`#0A0A0C`, `#141416`, `#18181B`) for depth.
- **Editorial Typography**: Stark contrast, large-scale headlines, refined typographic hierarchy, and museum-grade negative space.
- **Cinematic Hero**: Integration of custom character video loop with graceful poster fallback, muted autoplay, and hold-last-frame dynamics.
- **Buttery Motion**: Smooth scrolling powered by Lenis combined with choreographed GSAP entrance and reveal timelines.
- **Zero Fiction**: Real data architecture only. No placeholder lorem-ipsum client names or fabricated project case studies.

---

## 2. Technical Stack & Implementation Rationale
| Layer | Tool | Rationale |
|---|---|---|
| **Framework** | React 19 + TypeScript | Industry standard component model with end-to-end type safety. |
| **Tooling** | Vite 6 | Sub-second HMR, optimized Rollup bundling, minimal footprint. |
| **CSS System** | Tailwind CSS v3.4 + PostCSS | Utility-first styling combined with CSS custom variables for design tokens. |
| **Motion** | GSAP 3 + @gsap/react | High-performance canvas and DOM choreography without jank. |
| **Scroll** | Lenis v1.1 | Natural inertial scroll normalization with reduced-motion support. |
| **Routing** | React Router v7 (`react-router-dom`) | Declarative client-side routing with clean URL parameters. |
| **Icons** | Lucide React | Sharp, consistent, tree-shakeable SVG icons. |
| **Hosting** | Render Static Site | Global CDN edge delivery, automatic TLS, zero maintenance cost. |

---

## 3. Current Implementation Status (Task 01)
- [x] Workspace verified (Node.js v24.15.0, npm v11.12.1, Git v2.54.0).
- [x] React 19, Vite, TypeScript, Tailwind CSS, GSAP, Lenis, React Router, Lucide React configured.
- [x] Standard folder structure created with Git preservation across all media categories.
- [x] Strongly typed data models established (`src/types/project.ts`, `src/data/profile.ts`, `src/data/projects.ts`, `src/data/navigation.ts`, `src/data/siteConfig.ts`).
- [x] Client-side routing operational (`/`, `/work`, `/work/:slug`, 404).
- [x] Global styling foundation (#000000 background, off-white text, design tokens, responsive container, focus states, reduced-motion).
- [x] Cinematic hero media configurations prepared in `src/data/siteConfig.ts`.
- [x] `render.yaml` static site specification prepared with SPA rewrite rules.
- [x] Verification passed: TypeScript (`tsc -b`), ESLint (`eslint .`), Production Build (`vite build`).

---

## 4. Current Limitations & Next Steps
- **Hero Video & Poster Assets**: Media files (`hero-desktop.mp4`, `hero-desktop.webm`, `hero-poster.webp`, `hero-mobile.webp`) will be added to `public/assets/` by the user.
- **Visual Design & Typography Tokens**: To be fully refined in **Task 02: Design system and cinematic hero UI**.
