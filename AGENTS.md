# AGENTS.md — AI Agent Engineering Guide & Operating Rules

> **CRITICAL DIRECTIVE FOR ALL AI CODING AGENTS:**
> Read this file and all documents in `/docs` before initiating any work on this codebase.
> You must preserve all previously established architectural, design, and styling decisions.
> Never make out-of-scope modifications. Update project documentation upon completing any task.

---

## 1. Project Purpose & Target Audience
- **Purpose**: A production-ready, ultra-premium personal portfolio website for an accomplished graphic designer, visual artist, and creative director applying for immediate high-level creative roles.
- **Tone & Identity**: Pure black (#000000), stark editorial typography, cinematic atmosphere, buttery smooth interactions, high-end gallery aesthetics akin to a prestigious design studio (e.g., Pentagram, Made Thought, Studio Dumbar) rather than a cookie-cutter template.
- **Target Audience**: Design directors, hiring managers at top-tier creative agencies, high-profile commercial clients, and art directors.

---

## 2. Technology Stack & Package Rules
- **Core Framework**: React 19 + TypeScript (strict mode enabled).
- **Build System**: Vite 6.
- **Styling**: Tailwind CSS + PostCSS with Autoprefixer + Custom CSS variables.
- **Animation**: GSAP (GreenSock) + `@gsap/react`.
- **Smooth Scrolling**: Lenis (with native reduced-motion fallback).
- **Routing**: React Router (`react-router-dom` v7).
- **Icons**: Lucide React (`lucide-react`).
- **Deployment Platform**: Render Static Site (`render.yaml`).
- **Rule**: Do not add unnecessary heavyweight component libraries (e.g. MUI, Chakra, Bootstrap), backend servers, or databases. Keep the bundle lean and performant.

---

## 3. Directory & File Organization
```text
gd_portfolio/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── profile/          # Designer portraits, hero poster & mobile fallbacks
│   │   │   ├── logos/            # Client logos & monograms
│   │   │   ├── branding/         # Brand identity mockups & collateral
│   │   │   ├── posters/          # Poster art & typography
│   │   │   ├── social-media/     # Marketing & campaign assets
│   │   │   ├── mockups/          # Editorial, packaging & 3D mockups
│   │   │   └── other/            # Miscellaneous visual assets
│   │   ├── videos/               # Hero videos (hero-desktop.mp4, hero-desktop.webm)
│   │   ├── audio/                # Ambient sound design assets (if enabled)
│   │   ├── fonts/                # Self-hosted webfonts
│   │   └── documents/            # Resume / CV PDF documents
│   ├── favicon.svg               # Editorial vector monogram icon
│   └── robots.txt                # Search index directives
├── src/
│   ├── components/
│   │   ├── layout/               # Header, Footer, Layout wrapper
│   │   ├── ui/                   # Buttons, badges, modal dialogs, drawers
│   │   ├── animations/           # GSAP transition wrappers, reveal effects
│   │   └── portfolio/            # Gallery grids, filter bars, project cards
│   ├── sections/                 # Modular home sections (Hero, Featured, About, Contact)
│   ├── pages/                    # Route views (HomePage, WorkPage, ProjectDetailPage, NotFoundPage)
│   ├── data/                     # Centralized content (profile.ts, projects.ts, navigation.ts, siteConfig.ts)
│   ├── hooks/                    # Reusable React hooks (useSmoothScroll, useMediaQuery, useReducedMotion)
│   ├── types/                    # Shared TypeScript interfaces & types
│   ├── utils/                    # Helper functions (formatting, slugify, cn)
│   ├── styles/                   # index.css with reset, design tokens & utilities
│   ├── App.tsx                   # Central router definition
│   └── main.tsx                  # Application entry point
├── docs/                         # Authoritative documentation suite
│   ├── PROJECT_CONTEXT.md
│   ├── DESIGN_SYSTEM.md
│   ├── TASK_TRACKER.md
│   └── UPDATE_GUIDE.md
├── AGENTS.md                     # This file
├── README.md                     # General setup & quickstart guide
├── render.yaml                   # Infrastructure-as-code specification for Render
├── .gitignore
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

---

## 4. Architecture & Coding Conventions
- **Strict Typing**: All components, data files, and utilities must have explicit TypeScript types. Never use `any`.
- **Modular Components**: Each component must be self-contained, typed with `React.FC` or typed props, and placed in its appropriate subfolder.
- **Centralized Content**: All textual content, links, project items, and personal details must reside inside `src/data/`. Never hardcode business data or portfolio items directly in page components.
- **No Fictitious Content**: Never generate fake clients, fake awards, fake testimonials, or fictional case studies. Use clearly marked placeholders (e.g. `[Client Name]`) until the user provides actual data.

---

## 5. Styling & Visual Identity Standards
- **Pure Black Foundation**: Background must remain `#000000`. Do not use soft gray backgrounds for the global canvas.
- **Foreground Contrast**: Primary typography is off-white (`#F4F4F5`), secondary/muted typography is `#A1A1AA`, borders are subtle `#27272A`.
- **Editorial Typography**: Large display scales, tight tracking for headlines, uppercase metadata labels, and generous negative space.
- **Component Styling**: Use Tailwind utility classes combined with custom CSS variables where token consistency is critical.

---

## 6. Motion & Animation Principles
- **Motion Philosophy**: Motion must feel physical, cinematic, deliberate, and high-fashion. Avoid chaotic or bouncy animations.
- **GSAP & Lenis**: Use GSAP timelines for sequenced intros. Always clean up GSAP contexts (`gsap.context()` or `useGSAP`) on unmount to prevent memory leaks.
- **Accessibility / Reduced Motion**: Respect `prefers-reduced-motion: reduce`. When active, disable Lenis smooth scrolling, skip entrance animations, and render static states immediately.

---

## 7. Cinematic Hero Video Handling
- Asset paths are defined in `src/data/siteConfig.ts` → `heroMedia`:
  - `desktopVideoMp4`: `/assets/videos/hero-desktop.mp4` ✅ (uploaded)
  - `desktopVideoWebm`: `''` (not yet available — set path to re-enable WebM source)
  - `posterFallbackPng`: `/assets/images/profile/hero-poster.png` ✅ (uploaded)
  - `mobileFallback`: `/assets/images/profile/hero-poster.png` (reuses poster until hero-mobile.webp is added)
- **Video element**: `className="hero-media absolute inset-0 w-full h-full"` — no inline `style` for object-fit/position (CSS class handles responsive switching).
  - **Desktop (≥768px)**: `object-fit: contain`, `object-position: center right` — full 16:9 composition preserved, black letterbox edges blend into `#000000` background.
  - **Mobile (<768px)**: `object-fit: cover`, `object-position: 62% 18%` — character fills portrait frame prominently; face and body visible.
  - Do NOT add inline `style={{ objectFit, objectPosition }}` — this blocks the CSS media query from applying mobile overrides.
  - Do NOT use `width: 60%` or similar column constraints on the video element.
- **Global CSS** (`src/styles/index.css`):
  - `video.absolute { height: 100%; max-width: none; }` — overrides `height: auto` reset.
  - `.hero-media { object-fit: cover; object-position: 62% 18%; }` — mobile default.
  - `@media (min-width: 768px) { .hero-media { object-fit: contain; object-position: center right; } }` — desktop override.
- **Sound system**: 3-state (`on` / `off` / `blocked`). No localStorage persistence — resets to `on` on every page load.
  - Autoplay: attempts unmuted → falls back to muted silently.
  - `blocked` state shows "ENABLE SOUND" — resolved automatically on first user click, touch, or keydown anywhere on the page (no sound button click required).
  - Sound toggle button (SOUND ON / SOUND OFF / ENABLE SOUND) reflects actual audio state.
- The hero video must:
  - Play inline with `playsInline`.
  - Play entrance once and hold the final video frame (`onEnded` → pause).
  - Gracefully display poster fallback when video is unavailable.
  - Provide accessible sound toggle and replay controls.

---

## 8. Verification & QA Protocol
Before concluding any task, execute the verification suite:
1. `npx tsc -b` — Must pass with 0 errors.
2. `npm run lint` — Must pass with 0 errors.
3. `npm run build` — Must produce a clean `dist/` bundle without warnings or failures.
4. Verify all routes render without runtime exceptions.

---

## 9. Operating Rules for Subsequent Tasks
1. Execute **only** the single task requested by the user.
2. **Never** automatically jump ahead to the next task in `docs/TASK_TRACKER.md`.
3. Update `docs/TASK_TRACKER.md` and related docs after each task is completed and verified.
4. Provide a structured completion report and await user feedback.
