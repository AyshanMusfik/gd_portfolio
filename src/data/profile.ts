export interface SocialLink {
  readonly platform: string;
  readonly url: string;
  readonly handle?: string;
  readonly ariaLabel: string;
}

export interface ProfileData {
  readonly fullName: string;
  readonly roleTitle: string;
  readonly location: string;
  readonly availability: {
    readonly status: 'available' | 'busy' | 'unavailable';
    readonly message: string;
  };
  readonly bioSummary: string;
  readonly fullBio: readonly string[];
  readonly contactEmail: string;
  readonly socialLinks: readonly SocialLink[];
  readonly coreDisciplines: readonly string[];
  readonly softwareStack: readonly string[];
}

export const profileData: ProfileData = {
  fullName: '[Designer Full Name]',
  roleTitle: 'Graphic Designer & Visual Artist',
  location: '[City, Country]',
  availability: {
    status: 'available',
    message: 'Available for freelance projects and full-time opportunities',
  },
  bioSummary:
    '[Placeholder: Brief editorial statement summarizing creative focus, discipline, and design philosophy.]',
  fullBio: [
    '[Placeholder: Detailed paragraph regarding creative background, training, and specialization.]',
    '[Placeholder: Detailed paragraph regarding approach to typography, layout, and visual identity systems.]',
  ],
  contactEmail: 'hello@example.com',
  socialLinks: [
    {
      platform: 'Behance',
      url: 'https://behance.net',
      handle: '@placeholder',
      ariaLabel: 'View Behance portfolio',
    },
    {
      platform: 'Instagram',
      url: 'https://instagram.com',
      handle: '@placeholder',
      ariaLabel: 'View Instagram profile',
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com',
      handle: '@placeholder',
      ariaLabel: 'Connect on LinkedIn',
    },
    {
      platform: 'Dribbble',
      url: 'https://dribbble.com',
      handle: '@placeholder',
      ariaLabel: 'View Dribbble portfolio',
    },
  ],
  coreDisciplines: [
    'Brand Identity Design',
    'Editorial & Print',
    'Poster & Typographic Art',
    'Packaging Systems',
    'Motion Graphics',
    'Digital Art Direction',
  ],
  softwareStack: [
    'Adobe Illustrator',
    'Adobe Photoshop',
    'Adobe InDesign',
    'Adobe After Effects',
    'Figma',
    'Blender',
  ],
};
