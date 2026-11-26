# Content & Project Update Guide

This guide explains how to maintain the portfolio, update personal information, add real projects, customize hero copy, and manage media assets — either manually or with AI coding agents.

---

## 1. Updating Hero Content & Copy
All hero section copy is centralized in:
**File**: `src/data/siteConfig.ts`

- **Availability Indicator**: Edit `heroContent.availability.text` and `isAvailable`.
- **Main Headline**: Edit `heroContent.headlineLines` array (renders line-by-line with overflow masks).
  ```typescript
  headlineLines: ['CREATIVE', 'GRAPHIC', 'DESIGNER.'],
  ```
- **Supporting Copy**: Edit `heroContent.supportingLines` array.
- **CTAs**: Modify labels and paths in `heroContent.primaryCta` and `heroContent.secondaryCta`.
- **Services Marquee**: Update `servicesMarquee` array with your specializations.
- **Wordmark**: Modify `siteConfig.wordmark` to change the navbar logo text.

---

## 2. Cinematic Hero Video & Poster Upload
When your character hero video is ready:
1. Place video files in:
   - `public/assets/videos/hero-desktop.mp4` ✅ **Already uploaded**
   - `public/assets/videos/hero-desktop.webm` *(optional — VP9 codec, ~40% smaller; set `desktopVideoWebm` in siteConfig.ts when added)*
2. Place fallback posters in:
   - `public/assets/images/profile/hero-poster.png` ✅ **Already uploaded**
   - `public/assets/images/profile/hero-poster.webp` *(optional — smaller variant; set `posterFallbackWebp` in siteConfig.ts when added)*
   - `public/assets/images/profile/hero-mobile.webp` *(optional — portrait crop for mobile; set `mobileFallback` in siteConfig.ts when added)*
3. After placing files, update `src/data/siteConfig.ts` → `heroMedia` to point to the new paths.
4. Video automatically autoplays inline, muted by default, plays the entrance once, and locks the dramatic final pose without resetting or looping.

> [!CAUTION]
> **Filename issue:** Some systems (especially Windows) may save uploaded files with double extensions (e.g. `hero-poster.png.png` or `portrait.jpg.jpeg`). These cannot be referenced in URLs as-is. Always rename uploaded assets to single-extension filenames before updating siteConfig paths.

---

## 3. Updating Personal Information & Social Links
**File**: `src/data/profile.ts`
- Edit `fullName`, `roleTitle`, `location`, `availability`, `bioSummary`, `fullBio`, and `socialLinks`.

---

## 4. Adding Portfolio Projects
**File**: `src/data/projects.ts`
**Type Definition**: `src/types/project.ts`
- Follow the schema in `src/types/project.ts`. Add images to `public/assets/images/[category]/`.
- Run `npx tsc -b` and `npm run build` after adding projects to verify data integrity.
