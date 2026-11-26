# Premium Graphic Designer Portfolio Website

A cinematic, editorial graphic designer portfolio web application featuring a pure black visual identity, Lenis smooth scrolling, GSAP animation orchestration, responsive portfolio galleries, and individual case study showcases.

Built for immediate high-level creative job applications, art direction roles, and studio acquisitions.

---

## Technical Stack
- **Framework**: React 19 + TypeScript (Strict Mode)
- **Bundler & Dev Server**: Vite 6
- **Styling**: Tailwind CSS v3.4 + PostCSS with Autoprefixer
- **Motion & Dynamics**: GSAP 3 + `@gsap/react`
- **Smooth Inertial Scrolling**: Lenis
- **Routing**: React Router v7 (`react-router-dom`)
- **Iconography**: Lucide React
- **Hosting / Infrastructure**: Render Static Site (`render.yaml`)

---

## Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher, tested on Node v24)
- npm (v9.0.0 or higher)
- Git

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone <repository-url>
cd gd_portfolio
npm install
```

### 2. Development Server
Start the local Vite development server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Linting & Type Checking
Run ESLint and TypeScript compilation checks:
```bash
npm run lint
npx tsc -b
```

### 4. Production Build
Generate an optimized production build in `/dist`:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## Project Structure
```text
gd_portfolio/
├── public/                 # Static assets (images, videos, fonts, documents, robots.txt, favicon.svg)
├── src/
│   ├── components/         # Layout, UI primitives, animation containers
│   ├── sections/           # Modular page sections
│   ├── pages/              # Routed pages (HomePage, WorkPage, ProjectDetailPage, NotFoundPage)
│   ├── data/               # Centralized content (profile, projects, navigation, siteConfig)
│   ├── hooks/              # Reusable hooks (smooth scrolling, media queries)
│   ├── types/              # TypeScript definitions & schemas
│   ├── styles/             # Global CSS reset, tokens & Tailwind imports
│   ├── App.tsx             # Application routing tree
│   └── main.tsx            # DOM initialization
├── docs/                   # Full documentation suite
│   ├── PROJECT_CONTEXT.md
│   ├── DESIGN_SYSTEM.md
│   ├── TASK_TRACKER.md
│   └── UPDATE_GUIDE.md
├── AGENTS.md               # Operating guide for future AI agents
└── render.yaml             # Render static deployment configuration
```

---

## Deployment to Render
The repository includes a ready-to-deploy `render.yaml` specification:
1. Connect your GitHub repository to Render.
2. Select **New Static Site** or import via **Blueprint**.
3. Render automatically picks up:
   - Build Command: `npm ci && npm run build`
   - Publish Directory: `dist`
   - SPA Routing rewrite to `/index.html`

---

## Documentation
- Refer to `AGENTS.md` for AI agent instructions.
- Refer to `docs/TASK_TRACKER.md` for task roadmap and completion logs.
- Refer to `docs/DESIGN_SYSTEM.md` for styling tokens and typography standards.
- Refer to `docs/UPDATE_GUIDE.md` for instructions on adding projects and modifying profile content.
