export interface HeroMediaConfig {
  /**
   * Optional WebM source for the hero video (VP9 codec — ~40% smaller than MP4).
   * Set to empty string '' when no .webm file is available.
   * To add: encode hero-desktop.webm and place in /assets/videos/, then set this path.
   */
  readonly desktopVideoWebm: string;
  /** Path to MP4 hero video (H.264) — primary source */
  readonly desktopVideoMp4: string;
  /** Path to static PNG poster image shown while video loads */
  readonly posterFallbackPng: string;
  /**
   * Optional WebP poster (smaller file size). Set to '' when unavailable.
   * To add: convert hero-poster.png to .webp and place in /assets/images/profile/.
   */
  readonly posterFallbackWebp: string;
  /**
   * Mobile fallback image. Set to posterFallbackPng when no separate mobile image exists.
   * To add: create hero-mobile.webp (portrait crop) in /assets/images/profile/.
   */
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
  title: 'Ayshan Musfik — Creative Graphic Designer',
  shortTitle: 'Ayshan Musfik',
  wordmark: 'AYSHAN.',
  tagLine: 'Graphic Design, Social Media & Digital Content',
  description:
    'Ayshan Musfik — Creative Graphic Designer based in Sri Lanka. Specializing in branding, digital marketing, social media design, and print-ready artwork.',
  siteUrl: 'https://gd-portfolio.onrender.com',
  author: 'Ayshan Musfik',
  heroMedia: {
    // WebM not yet available. To add: encode hero-desktop.webm (VP9) and place in /assets/videos/.
    desktopVideoWebm: '',
    desktopVideoMp4: '/assets/videos/hero-desktop.mp4',
    posterFallbackPng: '/assets/images/profile/hero-poster.png',
    // WebP poster not yet available. To add: convert hero-poster.png to .webp.
    posterFallbackWebp: '',
    // No separate mobile image. Reusing poster as mobile fallback.
    // To add: create hero-mobile.webp (portrait crop) in /assets/images/profile/.
    mobileFallback: '/assets/images/profile/hero-poster.png',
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
      path: '/about',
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
