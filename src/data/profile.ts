/**
 * profile.ts — Single Source of Truth for Personal & Professional Data
 *
 * All website components that display personal information must consume
 * this file. To update personal details, edit ONLY this file.
 *
 * Future AI agents: never hardcode personal data in components.
 */

// ─── Social Links ─────────────────────────────────────────────────────────────
export interface SocialLink {
  readonly platform: string;
  readonly url: string;
  readonly handle?: string;
  readonly ariaLabel: string;
}

// ─── Availability ─────────────────────────────────────────────────────────────
export interface AvailabilityStatus {
  readonly status: 'available' | 'busy' | 'unavailable';
  readonly message: string;
}

// ─── Experience ───────────────────────────────────────────────────────────────
export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly isPrimary: boolean; // true = graphic design role; false = additional experience
  readonly responsibilities: readonly string[];
  readonly tools?: readonly string[];
}

// ─── Education ────────────────────────────────────────────────────────────────
export interface EducationItem {
  readonly id: string;
  readonly qualification: string;
  readonly institution: string;
  readonly location: string;
  readonly period: string;
  readonly grade?: string;
}

// ─── Skill ────────────────────────────────────────────────────────────────────
export interface SkillItem {
  readonly id: string;
  readonly label: string;
}

// ─── Software Tool ────────────────────────────────────────────────────────────
export interface SoftwareTool {
  readonly id: string;
  readonly name: string;
  /** SVG icon name from simple-icons or a local icon path */
  readonly iconSlug: string;
  /** Short brand color for subtle accent */
  readonly brandColor: string;
}

// ─── Strength ─────────────────────────────────────────────────────────────────
export interface StrengthItem {
  readonly id: string;
  readonly label: string;
}

// ─── Profile Data ─────────────────────────────────────────────────────────────
export interface ProfileData {
  readonly fullName: string;
  readonly wordmark: string;
  readonly roleTitle: string;
  readonly specialization: string;
  readonly location: string;
  readonly email: string;
  readonly phone: string;
  readonly languages: readonly string[];
  readonly availability: AvailabilityStatus;
  readonly bioSummary: string;
  readonly bioHeadline: string;
  readonly bioIntro: string;
  readonly profilePhotoPath: string;
  readonly socialLinks: readonly SocialLink[];
  readonly experience: readonly ExperienceItem[];
  readonly education: readonly EducationItem[];
  readonly skills: readonly SkillItem[];
  readonly softwareTools: readonly SoftwareTool[];
  readonly strengths: readonly StrengthItem[];
  readonly cvFilePath: string; // Set to '' until CV PDF is uploaded
}

// ─── Data Export ──────────────────────────────────────────────────────────────
export const profileData: ProfileData = {
  fullName: 'Ayshan Musfik',
  wordmark: 'AYSHAN.',
  roleTitle: 'Creative Graphic Designer',
  specialization: 'Graphic Design, Social Media & Digital Content',
  location: 'Kantale, Sri Lanka',
  email: 'ayshanmusfik@gmail.com',
  phone: '+94 75 999 2494',
  languages: ['English', 'Tamil', 'Sinhala'],

  availability: {
    status: 'available',
    message: 'Available for Work',
  },

  bioSummary:
    'Creative Graphic Designer specializing in branding, digital marketing, and print design. Based in Sri Lanka.',

  bioHeadline: 'I TURN IDEAS INTO VISUAL EXPERIENCES.',

  bioIntro:
    "I'm Ayshan Musfik, a creative and detail-oriented Graphic Designer with practical experience in branding, digital marketing graphics, promotional materials, and print design.\n\nMy approach combines creativity, typography, colour, layout, and visual communication to create meaningful and visually engaging designs. With a background in Software Engineering, I bring both creative and technical thinking to my work.",

  // Actual profile photo — uploaded to public/assets/images/profile/
  profilePhotoPath: '/assets/images/profile/portrait.jpg',

  // Social links — only verified, real profiles
  // LinkedIn: add URL when profile is confirmed
  socialLinks: [
    // {
    //   platform: 'LinkedIn',
    //   url: 'https://linkedin.com/in/ayshanmusfik',
    //   handle: 'Ayshan Musfik',
    //   ariaLabel: 'Connect with Ayshan Musfik on LinkedIn',
    // },
  ],

  // ─── Professional Experience ───────────────────────────────────────────────
  experience: [
    {
      id: 'exp-galaxy',
      company: 'Galaxy Printers (Pvt)',
      role: 'Graphic Designer',
      startDate: 'March 2026',
      endDate: 'October 2026',
      isPrimary: true,
      responsibilities: [
        'Designed promotional flyers, banners, brochures, and print-ready artwork.',
        'Created professional designs using Adobe Photoshop and Illustrator.',
        'Applied branding, typography, colour, and layout principles.',
        'Revised artwork based on customer feedback and printing requirements.',
      ],
      tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    },
    {
      id: 'exp-nolimit',
      company: 'Nolimit',
      role: 'Visual Merchandiser',
      startDate: 'July 2024',
      endDate: 'January 2025',
      isPrimary: true,
      responsibilities: [
        'Designed attractive in-store product displays.',
        'Maintained visual merchandising and brand presentation standards.',
        'Supported seasonal promotions and marketing displays.',
      ],
    },
    {
      id: 'exp-fs-design',
      company: 'FS Global Tourism (Pvt) Ltd',
      role: 'Graphic Designer',
      startDate: 'June 2023',
      endDate: 'October 2023',
      isPrimary: true,
      responsibilities: [
        'Designed social media posts, travel promotions, flyers, and banners.',
        'Created digital marketing graphics using Photoshop, Illustrator, and Canva.',
        'Developed branded promotional content for travel packages.',
        'Maintained visual consistency across marketing materials.',
      ],
      tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
    },
    {
      id: 'exp-fs-clerk',
      company: 'FS Global Tourism (Pvt) Ltd',
      role: 'Clerk (Data Entry)',
      startDate: 'June 2023',
      endDate: 'October 2023',
      isPrimary: false,
      responsibilities: [
        'Maintained customer records and booking information.',
        'Prepared reports, invoices, and administrative documentation.',
        'Organised digital records and supported daily office operations.',
      ],
    },
  ],

  // ─── Education ────────────────────────────────────────────────────────────
  education: [
    {
      id: 'edu-hnd',
      qualification: 'HND in Computing (Software Engineering)',
      institution: 'ESOFT Metro Campus',
      location: 'Trincomalee, Sri Lanka',
      period: '2024 – 2026',
      grade: 'Completed with Merit',
    },
    {
      id: 'edu-al',
      qualification: 'G.C.E. Advanced Level',
      institution: 'Sri Lanka',
      location: 'Sri Lanka',
      period: 'Completed',
    },
    {
      id: 'edu-ol',
      qualification: 'G.C.E. Ordinary Level',
      institution: 'Sri Lanka',
      location: 'Sri Lanka',
      period: 'Completed',
    },
  ],

  // ─── Creative Skills ──────────────────────────────────────────────────────
  skills: [
    { id: 'sk-01', label: 'Graphic Design' },
    { id: 'sk-02', label: 'Branding & Visual Identity' },
    { id: 'sk-03', label: 'Social Media Content Design' },
    { id: 'sk-04', label: 'Digital Marketing Creatives' },
    { id: 'sk-05', label: 'Typography & Layout Design' },
    { id: 'sk-06', label: 'Flyers, Banners & Brochures' },
    { id: 'sk-07', label: 'Print-Ready Artwork' },
    { id: 'sk-08', label: 'UI/UX Design' },
    { id: 'sk-09', label: 'Website Design' },
  ],

  // ─── Design Software ──────────────────────────────────────────────────────
  softwareTools: [
    {
      id: 'tool-ps',
      name: 'Adobe Photoshop',
      iconSlug: 'adobephotoshop',
      brandColor: '#31A8FF',
    },
    {
      id: 'tool-ai',
      name: 'Adobe Illustrator',
      iconSlug: 'adobeillustrator',
      brandColor: '#FF9A00',
    },
    {
      id: 'tool-canva',
      name: 'Canva',
      iconSlug: 'canva',
      brandColor: '#00C4CC',
    },
  ],

  // ─── Professional Strengths ───────────────────────────────────────────────
  strengths: [
    { id: 'str-01', label: 'Creativity & Innovation' },
    { id: 'str-02', label: 'Communication' },
    { id: 'str-03', label: 'Teamwork & Collaboration' },
    { id: 'str-04', label: 'Time Management' },
    { id: 'str-05', label: 'Attention to Detail' },
    { id: 'str-06', label: 'Adaptability' },
    { id: 'str-07', label: 'Problem Solving' },
  ],

  // ─── CV / Resume ─────────────────────────────────────────────────────────
  // Verified CV file located in public/assets/documents/
  cvFilePath: '/assets/documents/Ayshan_Musfik_Graphic_Designer.pdf',
};
