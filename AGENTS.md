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
│   │   │   ├── profile/              # Designer portraits, hero poster & mobile fallbacks
│   │   │   ├── logos/                # Client logos & monograms (JPG, converted from TIF)
│   │   │   ├── branding/             # Royal Nature Plus brand identity & packaging mockups
│   │   │   ├── posters/              # Campaign poster art & typography (JPG, converted from TIF)
│   │   │   ├── book frnt pg/         # Editorial book cover series (JPG)
│   │   │   ├── invitation/           # Event invitation suite designs (JPG, converted from TIF)
│   │   │   ├── visting card/         # Executive stationery & visiting card designs (JPG)
│   │   │   ├── social-media/         # Marketing & campaign assets
│   │   │   ├── mockups/              # Editorial, packaging & 3D mockups
│   │   │   └── other/                # Miscellaneous visual assets
│   │   ├── videos/                   # Hero videos (hero-desktop.mp4, hero-desktop.webm)
│   │   ├── audio/                    # Ambient sound design assets (if enabled)
│   │   ├── fonts/                    # Self-hosted webfonts
│   │   └── documents/                # Resume / CV PDF documents
│   ├── favicon.svg                   # Editorial vector monogram icon
│   └── robots.txt                    # Search index directives
├── src/
│   ├── components/
│   │   ├── layout/               # Header, Footer, Layout wrapper
│   │   ├── ui/                   # Buttons, badges, modal dialogs, drawers
│   │   ├── animations/           # GSAP transition wrappers, reveal effects
│   │   └── portfolio/            # CheckerboardGallery, ProjectDetailModal, Lightbox
│   ├── sections/                 # Modular home sections (Hero, Featured, About, Contact)
│   ├── pages/                    # Route views (HomePage, WorkPage, ProjectDetailPage, AboutPage, ContactPage, NotFoundPage)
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

---

## 10. Work Page & Portfolio Architecture (Task 04 — Completed)

### Component Hierarchy
```
WorkPage (/work)
  └── CheckerboardGallery          # 2-row horizontal editorial gallery
        └── [click] ProjectDetailModal  # Full-screen project detail overlay
              └── [click artwork] Lightbox  # Full-resolution image viewer
```

### Component Locations
| Component | Path | Purpose |
|---|---|---|
| `CheckerboardGallery` | `src/components/portfolio/CheckerboardGallery.tsx` | Horizontal 2-row checkerboard gallery with scroll/drag/touch/key navigation |
| `ProjectDetailModal` | `src/components/portfolio/ProjectDetailModal.tsx` | Full-screen project modal with artwork grid and prev/next project switcher |
| `Lightbox` | `src/components/portfolio/Lightbox.tsx` | Full-resolution artwork viewer with ← → ESC keyboard navigation |
| `WorkPage` | `src/pages/WorkPage.tsx` | Route page at `/work`; syncs selected project to URL `?project=slug` |
| `projects.ts` | `src/data/projects.ts` | Centralized project database — all portfolio content lives here |

### Project Data Structure (`src/data/projects.ts`)
Every project follows the `Project` interface (`src/types/project.ts`). Key fields:

```typescript
{
  id: 'project-01',          // Unique ID — never reuse
  slug: 'book-cover-series', // URL-safe slug — appears in ?project= param
  title: 'Book Cover Series',
  category: 'Editorial & Print',   // Must be a valid ProjectCategory
  shortDescription: '...',   // 1-2 sentence teaser; shown in mobile cards
  detailedDescription: '...', // 3-5 sentence curatorial statement in detail modal
  coverImage: { src: '/assets/images/...', alt: '...' },  // Gallery panel cover
  gallery: [                 // All artwork shown inside ProjectDetailModal
    { id: 'unique-id', url: '/assets/images/...', alt: '...', caption: '...' }
  ],
  tools: ['Adobe Illustrator', 'Photoshop'],
  year: '2024',
  featured: true,
  order: 1,                  // Display order in gallery (1 = first column)
}
```

### Current Projects (7 total)
| Order | ID | Title | Category | Asset Folder |
|---|---|---|---|---|
| 01 | `project-01` | Book Cover Series | Editorial & Print | `book frnt pg/` |
| 02 | `project-02` | Royal Nature Plus | Branding & Identity | `branding/`, `logos/Royal Nature Plus` |
| 03 | `project-03` | Campaign Posters | Poster Design | `posters/` |
| 04 | `project-04` | Logo Architecture | Branding & Identity | `logos/` |
| 05 | `project-05` | Invitation Suite | Editorial & Print | `invitation/` |
| 06 | `project-06` | Healthcare Brands | Branding & Identity | `logos/Health Care.jpg`, etc. |
| 07 | `project-07` | Stationery & Cards | Branding & Identity | `visting card/` |

### Adding a New Project (Future Agent Instructions)
1. Add new JPG assets to the appropriate folder under `public/assets/images/`.
   - If assets are TIF/TIFF: convert to web-optimized JPG (max 2560px, 85% quality) using WPF `TiffBitmapDecoder` — do NOT use `System.Drawing` (fails on CMYK). See `scripts/process-assets.ps1` for reference.
2. Open `src/data/projects.ts`.
3. Add a new object to the `projects` array following the structure above.
4. Set `order` to the next sequential number.
5. Add the project's assets to the `gallery` array — use actual file paths relative to `public/`.
6. Run `npx tsc --noEmit` and `npm run lint` to verify no type errors.
7. The gallery will automatically render the new project in the correct checkerboard position.

### Asset Format Rules
- **Source files**: Original TIF files are preserved on disk but **not committed** to Git (`.gitignore` excludes `*.tif`).
- **Web assets**: Only JPG conversions are committed. Keep files ≤ 2MB each.
- **Path convention**: All `src` / `url` paths are relative to `public/` and start with `/assets/`.
- **Spaces in folder names**: Allowed in paths (e.g. `book frnt pg/`) — browsers handle URL encoding automatically in `<img src>`.

### Lenis / Scroll Architecture
- The Work page uses `data-lenis-prevent` on the gallery scroll container to prevent Lenis from intercepting horizontal wheel events.
- `Layout.tsx` detects the `/work` route and sets `overflow-hidden h-screen` on `<main>` and hides the Footer — do not remove this logic.
- `ProjectDetailModal` locks `document.body.style.overflow = 'hidden'` while open and restores it on close.

### CSS Animation Utilities (Work Page)
These are defined in `src/styles/index.css` (not Tailwind config):
- `.animate-fadeIn` — used by `ProjectDetailModal` and `Lightbox` entrance
- `.animate-zoomIn` — used by `Lightbox` image swap
- `.no-scrollbar` — used by `CheckerboardGallery` horizontal scroll track

---

## 11. Personalization, About & Contact Pages (Task 05 — Completed)

### Single Source of Truth (`src/data/profile.ts`)
All personal branding, contact info, experience, education, skills, software tools, strengths, languages, and CV path are centralized in `src/data/profile.ts` (`profileData`).
- **Wordmark**: `AYSHAN.` (configured in `siteConfig.ts` and `profile.ts`)
- **Profile Photo**: `/assets/images/profile/portrait.jpg`
- **CV Document**: `/assets/documents/Ayshan_Musfik_Graphic_Designer.pdf` (wired to `cvFilePath`; conditional Download CV buttons on `/about` and `/contact`)
- **Social Links**: `socialLinks` array in `profile.ts` is populated with verified profiles (LinkedIn, Instagram, GitHub). See Section 12 for management rules.

### Pages & Routes
| Route | Component | Highlights |
|---|---|---|
| `/about` | `src/pages/AboutPage.tsx` | Oversized headline ("I TURN IDEAS INTO VISUAL EXPERIENCES."), portrait composition, GSAP ScrollTrigger reveals, Creative Skills grid, Design Tools (Photoshop, Illustrator, Canva), Experience timeline (primary design roles vs additional experience), Education, Strengths, Languages, and CTA with CV download. |
| `/contact` | `src/pages/ContactPage.tsx` | Oversized headline ("LET'S CREATE SOMETHING GREAT."), clickable email with copy-to-clipboard interaction, clickable phone, location (Kantale, Sri Lanka), availability indicator, direct email CTA, and conditional CV download. |

### Navigation Mapping
- `Home` → `/`
- `Work` → `/work`
- `About` / `ABOUT ME` → `/about`
- `Contact` / `Let's Talk` → `/contact`

---

## 12. Social Profile Management

### Adding or Updating Social Links
All social profile URLs are stored in `src/data/profile.ts` → `profileData.socialLinks[]`.

**To add a new platform:**
1. Add a new entry to `socialLinks` in `src/data/profile.ts` with:
   - `platform`: display name (e.g. `'LinkedIn'`)
   - `iconSlug`: must match a key in `iconMap` in `src/components/ui/SocialLinks.tsx`
   - `url`: verified, real profile URL only — never placeholder URLs
   - `handle`: username or display name shown in tooltip
   - `ariaLabel`: accessible description
   - `priority`: lower = shown first (`1` = LinkedIn, `2` = Instagram, `3` = GitHub)
2. Add the corresponding SVG icon component to `src/components/ui/SocialLinks.tsx` → `iconMap` (if adding a new platform).
3. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` to verify.

**Current verified profiles:**
| Platform  | URL | Priority |
|-----------|-----|----------|
| LinkedIn  | `https://www.linkedin.com/in/ayshan-musfik-876b78296/` | 1 |
| Instagram | `https://www.instagram.com/ayshan_musfik/` | 2 |
| GitHub    | `https://github.com/AyshanMusfik` | 3 |

**Rule:** Never add unverified or placeholder social links. Leave `socialLinks: []` if no verified URL exists.

### Where Social Icons Appear
| Location | Component | Props Used |
|----------|-----------|------------|
| Footer | `src/components/layout/Footer.tsx` | `<SocialLinks size="md" />` |
| Mobile nav | `src/components/layout/Navbar.tsx` | `<SocialLinks size="sm" />` |
| About page CTA | `src/pages/AboutPage.tsx` | `<SocialLinks size="lg" showLabels />` |
| Contact page card | `src/pages/ContactPage.tsx` | `<SocialLinks size="lg" showLabels className="flex-col items-start gap-4" />` |


---

## 13. Deployment Architecture (Render Static Site)

### Platform
- **Host**: [Render](https://render.com) — Static Site service
- **Repository**: `https://github.com/AyshanMusfik/gd_portfolio.git`
- **Branch**: `main`
- **Configuration file**: `render.yaml` (Infrastructure-as-Code)

### Render Configuration (`render.yaml`)
```yaml
services:
  - type: web
    name: gd-portfolio
    env: static
    buildCommand: npm ci && npm run build
    staticPublishPath: dist
    routes:
      - type: rewrite
        source: /*
        destination: /index.html   # SPA fallback — enables React Router direct URL access
    headers:
      - path: /assets/*
        name: Cache-Control
        value: public, max-age=31536000, immutable
```

> [!IMPORTANT]
> The `routes` rewrite `/* → /index.html` is **required** for React Router. Without it, direct navigation to `/work`, `/about`, `/contact` or page refreshes return a 404 on Render.

### Build & Deployment Rules
- **Build command**: `npm ci && npm run build` — always uses locked dependencies from `package-lock.json`
- **Publish directory**: `dist` — Vite output, excluded from Git via `.gitignore`
- **Node version**: inherits from Render's default; no `.node-version` file needed for current stack
- **Do NOT** commit the `dist/` folder — Render builds it on every deploy

### Asset Rules for Linux/Production
- **TIF source files excluded** via `.gitignore` (`*.tif`, `*.tiff`, `*.TIF`, `*.TIFF`) — web JPG conversions are committed
- **File paths are case-sensitive on Linux** — all `src` / `url` paths in `projects.ts`, `profile.ts`, and `siteConfig.ts` must exactly match the filename casing on disk
- **Hero video**: `hero-desktop.mp4` — 3.11 MB — well within GitHub's 100 MB file limit ✅
- **Double-extension artifacts** (e.g. `portrait.jpg.jpeg`) are excluded via `.gitignore`

### Git Workflow
| Step | Command |
|------|---------|
| Check status | `git status -s` |
| Stage all | `git add -A` |
| Commit | `git commit -m "feat: <description>"` |
| Push | `git push origin main` |

> [!CAUTION]
> Never `git push --force` on `main`. Never commit `node_modules/`, `dist/`, `.env`, or TIF files.

### Verification Before Every Push
```powershell
npx tsc --noEmit   # Must exit 0
npm run lint       # Must exit 0
npm run build      # Must exit 0 — produces clean dist/
git status -s      # Must be empty (or only intentional changes)
```

### Deployment Status
| Date | Commit | Status |
|------|--------|--------|
| 2026-11-26 | `c20fdd7` | ✅ Pushed to `origin/main` — awaiting Render deploy trigger |

