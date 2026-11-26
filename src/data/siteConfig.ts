export interface HeroMediaConfig {
  /** Configurable path to desktop MP4 hero video */
  readonly desktopVideoMp4: string;
  /** Configurable path to desktop WebM hero video */
  readonly desktopVideoWebm: string;
  /** Configurable path to static poster fallback */
  readonly posterFallback: string;
  /** Configurable path to mobile-optimized fallback image/poster */
  readonly mobileFallback: string;
  /** Playback settings */
  readonly settings: {
    readonly autoplay: boolean;
    readonly muted: boolean;
    readonly playsInline: boolean;
    readonly loop: boolean;
    readonly holdFinalFrame: boolean;
    readonly enableAudioToggle: boolean;
  };
}

export interface SiteConfig {
  readonly title: string;
  readonly shortTitle: string;
  readonly tagLine: string;
  readonly description: string;
  readonly siteUrl: string;
  readonly author: string;
  readonly heroMedia: HeroMediaConfig;
}

export const siteConfig: SiteConfig = {
  title: '[Designer Name] — Graphic Designer & Creative Director',
  shortTitle: '[Designer Name]',
  tagLine: 'Visual Identity, Editorial Design & Motion Artistry',
  description:
    'Premium graphic design portfolio showcasing brand identities, editorial systems, and motion design.',
  siteUrl: 'https://gd-portfolio.onrender.com',
  author: '[Designer Name]',
  heroMedia: {
    desktopVideoMp4: '/assets/videos/hero-desktop.mp4',
    desktopVideoWebm: '/assets/videos/hero-desktop.webm',
    posterFallback: '/assets/images/profile/hero-poster.webp',
    mobileFallback: '/assets/images/profile/hero-mobile.webp',
    settings: {
      autoplay: true,
      muted: true,
      playsInline: true,
      loop: false, // Entrance plays once, then holds final frame
      holdFinalFrame: true,
      enableAudioToggle: true,
    },
  },
};
