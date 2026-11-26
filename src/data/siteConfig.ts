export interface HeroMediaConfig {
  /** Configurable path to desktop WebM hero video (preferred) */
  readonly desktopVideoWebm: string;
  /** Configurable path to desktop MP4 hero video */
  readonly desktopVideoMp4: string;
  /** Configurable path to static PNG poster fallback */
  readonly posterFallbackPng: string;
  /** Configurable path to static WebP poster fallback */
  readonly posterFallbackWebp: string;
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

export interface HeroContentConfig {
  readonly availability: {
    readonly isAvailable: boolean;
    readonly text: string;
  };
  readonly headlineLines: readonly string[];
  readonly supportingLines: readonly string[];
  readonly primaryCta: {
    readonly label: string;
    readonly path: string;
  };
  readonly secondaryCta: {
    readonly label: string;
    readonly path: string;
  };
  readonly scrollIndicatorText: string;
}

export interface SiteConfig {
  readonly title: string;
  readonly shortTitle: string;
  readonly wordmark: string;
  readonly tagLine: string;
  readonly description: string;
  readonly siteUrl: string;
  readonly author: string;
  readonly heroMedia: HeroMediaConfig;
  readonly heroContent: HeroContentConfig;
  readonly servicesMarquee: readonly string[];
}

export const siteConfig: SiteConfig = {
  title: '[Designer Name] — Graphic Designer & Creative Director',
  shortTitle: '[Designer Name]',
  wordmark: 'STUDIO GD',
  tagLine: 'Visual Identity, Editorial Design & Creative Direction',
  description:
    'Premium graphic design portfolio showcasing visual identities, editorial design, and creative direction.',
  siteUrl: 'https://gd-portfolio.onrender.com',
  author: '[Designer Name]',
  heroMedia: {
    desktopVideoWebm: '/assets/videos/hero-desktop.webm',
    desktopVideoMp4: '/assets/videos/hero-desktop.mp4',
    posterFallbackPng: '/assets/images/profile/hero-poster.png',
    posterFallbackWebp: '/assets/images/profile/hero-poster.webp',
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
  heroContent: {
    availability: {
      isAvailable: true,
      text: 'AVAILABLE FOR WORK',
    },
    headlineLines: ['CREATIVE', 'GRAPHIC', 'DESIGNER.'],
    supportingLines: [
      'Visual identities.',
      'Meaningful designs.',
      'Lasting impressions.',
    ],
    primaryCta: {
      label: 'EXPLORE MY WORK',
      path: '/work',
    },
    secondaryCta: {
      label: 'ABOUT ME',
      path: '#about',
    },
    scrollIndicatorText: 'SCROLL TO EXPLORE',
  },
  servicesMarquee: [
    'GRAPHIC DESIGN',
    'BRAND IDENTITY',
    'LOGO DESIGN',
    'POSTER DESIGN',
    'SOCIAL MEDIA DESIGN',
    'VISUAL COMMUNICATION',
  ],
};
