# Content & Project Update Guide

This guide explains how to maintain the portfolio, add real projects, update designer information, and manage media assets — either manually or with AI coding agents.

---

## 1. Updating Personal Information
All profile information is stored in a single source of truth:
**File**: `src/data/profile.ts`

To update:
1. **Full Name & Role**: Modify `fullName` and `roleTitle`.
2. **Location & Availability**: Update `location` and `availability.status` (`'available'` | `'busy'` | `'unavailable'`).
3. **Bio Statement**: Update `bioSummary` (shown in hero/footer) and `fullBio` array (multi-paragraph bio on About section).
4. **Social Networks**: Edit `socialLinks` to add or update your Behance, Instagram, LinkedIn, and Dribbble handles and URLs.
5. **Skills & Software**: Update `coreDisciplines` and `softwareStack` arrays.

---

## 2. Adding a New Portfolio Project
Projects are strictly typed and managed in:
**File**: `src/data/projects.ts`
**Type Definition**: `src/types/project.ts`

### Step 1: Copy your project images/videos into public assets
Save media in:
- Cover image: `public/assets/images/[category]/project-slug-cover.webp`
- Gallery items: `public/assets/images/[category]/project-slug-detail-1.webp`

### Step 2: Add an entry into `projects` array in `src/data/projects.ts`
```typescript
{
  id: 'unique-project-id',
  slug: 'project-url-slug',
  title: 'Project Title',
  category: 'Branding & Identity', // Must match ProjectCategory
  shortDescription: 'One or two sentences summarizing the project brief and outcome.',
  detailedDescription: 'Full editorial breakdown of the creative direction, typography, and applications.',
  coverImage: {
    src: '/assets/images/branding/project-slug-cover.webp',
    alt: 'Project Title brand mockups',
  },
  gallery: [
    {
      id: 'p1-gallery-1',
      url: '/assets/images/branding/project-slug-detail-1.webp',
      alt: 'Stationery and packaging showcase',
      caption: 'Stationery system printed on textured cotton paper',
    },
  ],
  tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
  year: '2024',
  featured: true, // Set to true to highlight on the homepage
  client: {
    name: 'Client or Studio Name',
    industry: 'Fashion / Tech / Architecture',
    role: 'Lead Visual Designer',
  },
  externalLinks: [
    {
      label: 'Behance Case Study',
      url: 'https://behance.net/...',
      type: 'behance',
    },
  ],
  order: 2,
}
```

---

## 3. Cinematic Hero Video Integration
When your character hero video is finalized:
1. Place desktop video in:
   `public/assets/videos/hero-desktop.mp4`
   `public/assets/videos/hero-desktop.webm`
2. Place fallback posters in:
   `public/assets/images/profile/hero-poster.webp`
   `public/assets/images/profile/hero-mobile.webp`
3. Verify or adjust playback configuration in `src/data/siteConfig.ts` if needed.

---

## 4. Modifying Navigation Links
To adjust top navigation or footer links:
**File**: `src/data/navigation.ts`
Modify `mainNavigation` and `footerNavigation` arrays.

---

## 5. Working with AI Coding Agents
When asking an AI agent to perform updates:
1. Direct the agent to read `AGENTS.md` and `docs/UPDATE_GUIDE.md`.
2. Provide the real project data (title, brief, client, images).
3. Instruct the agent to strictly follow `src/types/project.ts`.
4. Ensure the agent runs `npx tsc -b` and `npm run build` after editing.
