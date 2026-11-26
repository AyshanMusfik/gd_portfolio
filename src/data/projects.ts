import type { Project } from '../types/project';

/**
 * Centralized Project Database
 *
 * Sourced directly from authentic uploaded artwork in public/assets/images/
 * Covers: Book Covers, Brand Packaging, Campaign Posters, Logo Architecture,
 * Event Invitations, Healthcare Systems, and Executive Stationery.
 */
export const projects: readonly Project[] = [
  {
    id: 'project-01',
    slug: 'book-cover-series',
    title: 'Book Cover Series',
    category: 'Editorial & Print',
    shortDescription:
      'Editorial publication design and book cover collection exploring typography, layout hierarchies, and visual storytelling.',
    detailedDescription:
      'A comprehensive series of editorial book covers developed with strong typographic expression, carefully calibrated color palettes, and structured grid compositions. Each cover delivers distinct literary tone while maintaining a cohesive publication identity.',
    coverImage: {
      src: '/assets/images/book frnt pg/3.jpg',
      alt: 'Book Cover Design Edition 03',
    },
    gallery: [
      {
        id: 'book-1',
        url: '/assets/images/book frnt pg/3.jpg',
        alt: 'Editorial Book Cover Edition 03',
        caption: 'Book Cover Series — Edition 03',
      },
      {
        id: 'book-2',
        url: '/assets/images/book frnt pg/10.jpg',
        alt: 'Editorial Book Cover Edition 10',
        caption: 'Book Cover Series — Edition 10',
      },
      {
        id: 'book-3',
        url: '/assets/images/book frnt pg/14.jpg',
        alt: 'Editorial Book Cover Edition 14',
        caption: 'Book Cover Series — Edition 14',
      },
      {
        id: 'book-4',
        url: '/assets/images/book frnt pg/17.jpg',
        alt: 'Editorial Book Cover Edition 17',
        caption: 'Book Cover Series — Edition 17',
      },
      {
        id: 'book-5',
        url: '/assets/images/book frnt pg/18.jpg',
        alt: 'Editorial Book Cover Edition 18',
        caption: 'Book Cover Series — Edition 18',
      },
      {
        id: 'book-6',
        url: '/assets/images/book frnt pg/19.jpg',
        alt: 'Editorial Book Cover Edition 19',
        caption: 'Book Cover Series — Edition 19',
      },
      {
        id: 'book-7',
        url: '/assets/images/book frnt pg/20.jpg',
        alt: 'Editorial Book Cover Edition 20',
        caption: 'Book Cover Series — Edition 20',
      },
    ],
    tools: ['Adobe InDesign', 'Adobe Photoshop', 'Typography Systems'],
    year: '2024',
    featured: true,
    order: 1,
  },
  {
    id: 'project-02',
    slug: 'royal-nature-plus',
    title: 'Royal Nature Plus',
    category: 'Branding & Identity',
    shortDescription:
      'Comprehensive brand identity system, organic packaging design, and visual guidelines created for Royal Nature Plus.',
    detailedDescription:
      'Complete brand identity and product packaging suite designed for Royal Nature Plus. The project encompassed brand mark architecture, label packaging systems, color system engineering, and marketing collateral designed to communicate organic purity and premium market positioning.',
    coverImage: {
      src: '/assets/images/logos/Royal Nature Plus@300x-100.jpg',
      alt: 'Royal Nature Plus Brand Identity Mark',
    },
    gallery: [
      {
        id: 'rnp-1',
        url: '/assets/images/logos/Royal Nature Plus@300x-100.jpg',
        alt: 'Royal Nature Plus Brand Emblem',
        caption: 'Primary Brand Mark Architecture',
      },
      {
        id: 'rnp-2',
        url: '/assets/images/branding/Artboard 1 copy.jpg',
        alt: 'Royal Nature Plus Identity Artboard',
        caption: 'Brand Collateral & Composition Artboard',
      },
      {
        id: 'rnp-3',
        url: '/assets/images/branding/Artboard 1_4@300x-100.jpg',
        alt: 'Product Packaging Label System 01',
        caption: 'Product Packaging Label System — Variant A',
      },
      {
        id: 'rnp-4',
        url: '/assets/images/branding/Artboard 1_44@300x-100.jpg',
        alt: 'Product Packaging Label System 02',
        caption: 'Product Packaging Label System — Variant B',
      },
      {
        id: 'rnp-5',
        url: '/assets/images/branding/sss copy 4@300x-100.jpg',
        alt: 'Package Artboard & Layout Mockup',
        caption: 'Packaging Layout Specification',
      },
      {
        id: 'rnp-6',
        url: '/assets/images/branding/lg only.jpg',
        alt: 'Vector Mark Geometry',
        caption: 'Vector Trademark Geometry & Construction',
      },
      {
        id: 'rnp-7',
        url: '/assets/images/branding/WhatsApp Image 2026-11-26 at 5.43.40 PM.jpeg',
        alt: 'Physical Packaging Mockup',
        caption: 'Physical Application & Label Print Review',
      },
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Packaging Layout'],
    year: '2024',
    featured: true,
    order: 2,
  },
  {
    id: 'project-03',
    slug: 'editorial-posters',
    title: 'Campaign Posters',
    category: 'Poster Design',
    shortDescription:
      'Bold typographic recruitment and campaign poster collection designed with high-contrast layouts and strict grids.',
    detailedDescription:
      'A multi-format visual campaign poster series created for corporate recruitment and professional disciplines. Each poster pairs stark editorial typography with striking imagery, clear hierarchies, and bold functional communication.',
    coverImage: {
      src: '/assets/images/posters/Software Developer.jpg',
      alt: 'Software Developer Campaign Poster',
    },
    gallery: [
      {
        id: 'post-1',
        url: '/assets/images/posters/Software Developer.jpg',
        alt: 'Software Developer Campaign Poster',
        caption: 'Software Developer Recruitment Poster',
      },
      {
        id: 'post-2',
        url: '/assets/images/posters/Accountant.jpg',
        alt: 'Senior Accountant Editorial Poster',
        caption: 'Corporate Accountant Announcement Poster',
      },
      {
        id: 'post-3',
        url: '/assets/images/posters/Barista.jpg',
        alt: 'Hospitality & Barista Recruitment Poster',
        caption: 'Specialty Hospitality Campaign Poster',
      },
      {
        id: 'post-4',
        url: '/assets/images/posters/House Drivers.jpg',
        alt: 'Logistics Campaign Poster',
        caption: 'Transportation & Logistics Announcement',
      },
      {
        id: 'post-5',
        url: '/assets/images/posters/Female Customer Service officers.jpg',
        alt: 'Customer Experience Campaign Poster',
        caption: 'Customer Service Professional Poster',
      },
      {
        id: 'post-6',
        url: '/assets/images/posters/Account Assistent.jpg',
        alt: 'Financial Assistant Poster',
        caption: 'Accounts Assistant Announcement Poster',
      },
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Grid Systems'],
    year: '2024',
    featured: true,
    order: 3,
  },
  {
    id: 'project-04',
    slug: 'commercial-monograms',
    title: 'Logo Architecture',
    category: 'Branding & Identity',
    shortDescription:
      'An extensive archive of commercial trademarks, corporate symbols, geometric monograms, and institutional crests.',
    detailedDescription:
      'A curated collection of bespoke commercial logos, monograms, and institutional identity marks. Developed across tech, sports, retail, and corporate sectors, each symbol exemplifies balance, memorability, and scalability across digital and physical touchpoints.',
    coverImage: {
      src: '/assets/images/logos/Smart Lanka.jpg',
      alt: 'Smart Lanka Corporate Brand Mark',
    },
    gallery: [
      {
        id: 'logo-1',
        url: '/assets/images/logos/Smart Lanka.jpg',
        alt: 'Smart Lanka Corporate Logo',
        caption: 'Smart Lanka — Technology Brand Identity',
      },
      {
        id: 'logo-2',
        url: '/assets/images/logos/07.png',
        alt: '07 Geometric Emblem',
        caption: 'Number 07 Monogram & Crest Mark',
      },
      {
        id: 'logo-3',
        url: '/assets/images/logos/M target 3.png',
        alt: 'M Target Precision Emblem',
        caption: 'M-Target Dynamic Precision Emblem',
      },
      {
        id: 'logo-4',
        url: '/assets/images/logos/Star Hardware.jpg',
        alt: 'Star Hardware Identity Mark',
        caption: 'Star Hardware — Retail Commercial Mark',
      },
      {
        id: 'logo-5',
        url: '/assets/images/logos/Star Hardware 2.jpg',
        alt: 'Star Hardware Alternate System',
        caption: 'Star Hardware — Brand Identity Alternate',
      },
      {
        id: 'logo-6',
        url: '/assets/images/logos/KR Bike Rent@300x-100.jpg',
        alt: 'KR Bike Rental Monogram',
        caption: 'KR Bike Rental — Dynamic Mobility Monogram',
      },
      {
        id: 'logo-7',
        url: '/assets/images/logos/Photography.jpg',
        alt: 'Photography Studio Logo',
        caption: 'Creative Photography Studio Identity',
      },
      {
        id: 'logo-8',
        url: '/assets/images/logos/IP Acadamy.jpg',
        alt: 'IP Academy Institutional Crest',
        caption: 'IP Academy — Educational Institutional Identity',
      },
      {
        id: 'logo-9',
        url: '/assets/images/logos/2k19 ol batch logo ayshan.jpg',
        alt: '2K19 Batch Monogram',
        caption: 'Commemorative Batch Monogram Mark',
      },
      {
        id: 'logo-10',
        url: '/assets/images/logos/senior sports club thampalakamam.jpg',
        alt: 'Senior Sports Club Emblem',
        caption: 'Senior Sports Club — Athletic Club Crest',
      },
    ],
    tools: ['Adobe Illustrator', 'Vector Geometry', 'Symbol Design'],
    year: '2023 - 2024',
    featured: true,
    order: 4,
  },
  {
    id: 'project-05',
    slug: 'invitation-suite',
    title: 'Invitation Suite',
    category: 'Editorial & Print',
    shortDescription:
      'Ceremonial print collateral, celebration invitation cards, and custom typographic event stationery.',
    detailedDescription:
      'A distinguished collection of ceremonial invitations and social announcement suites. Designed with elaborate borders, refined typography, and ornate composition for formal ceremonies, academic welcomes, and celebrations.',
    coverImage: {
      src: '/assets/images/invitation/Invitation 01.jpg',
      alt: 'Formal Ceremonial Invitation Design 01',
    },
    gallery: [
      {
        id: 'inv-1',
        url: '/assets/images/invitation/Invitation 01.jpg',
        alt: 'Formal Ceremonial Invitation 01',
        caption: 'Ceremonial Invitation Suite — Edition 01',
      },
      {
        id: 'inv-2',
        url: '/assets/images/invitation/Invitation 02.jpg',
        alt: 'Formal Ceremonial Invitation 02',
        caption: 'Ceremonial Invitation Suite — Edition 02',
      },
      {
        id: 'inv-3',
        url: '/assets/images/invitation/Invitation 03.jpg',
        alt: 'Formal Ceremonial Invitation 03',
        caption: 'Ceremonial Invitation Suite — Edition 03',
      },
      {
        id: 'inv-4',
        url: '/assets/images/invitation/Invitation 04.jpg',
        alt: 'Formal Ceremonial Invitation 04',
        caption: 'Ceremonial Invitation Suite — Edition 04',
      },
      {
        id: 'inv-5',
        url: '/assets/images/invitation/Invitation 05.jpg',
        alt: 'Formal Ceremonial Invitation 05',
        caption: 'Ceremonial Invitation Suite — Edition 05',
      },
      {
        id: 'inv-6',
        url: '/assets/images/invitation/Invitation 06.jpg',
        alt: 'Formal Ceremonial Invitation 06',
        caption: 'Ceremonial Invitation Suite — Edition 06',
      },
      {
        id: 'inv-7',
        url: '/assets/images/invitation/Invitation 07.jpg',
        alt: 'Formal Ceremonial Invitation 07',
        caption: 'Ceremonial Invitation Suite — Edition 07',
      },
      {
        id: 'inv-8',
        url: '/assets/images/invitation/Invitation 08.jpg',
        alt: 'Formal Ceremonial Invitation 08',
        caption: 'Ceremonial Invitation Suite — Edition 08',
      },
      {
        id: 'inv-9',
        url: '/assets/images/invitation/Welcome Juniors.jpg',
        alt: 'Welcome Juniors Celebration Suite 01',
        caption: 'Academic Welcome Celebration Banner',
      },
      {
        id: 'inv-10',
        url: '/assets/images/invitation/Welcome Juniors 02.jpg',
        alt: 'Welcome Juniors Celebration Suite 02',
        caption: 'Welcome Juniors Collateral System',
      },
    ],
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Print Production'],
    year: '2024',
    featured: true,
    order: 5,
  },
  {
    id: 'project-06',
    slug: 'healthcare-identities',
    title: 'Healthcare Brands',
    category: 'Branding & Identity',
    shortDescription:
      'Specialized visual identities, medical emblems, and business stationery created for healthcare and wellness organizations.',
    detailedDescription:
      'A specialized branding portfolio tailored for healthcare providers, pharmaceutical services, and childcare wellness clinics. Each identity balances clinical professionalism with approachable empathy and distinct visual clarity.',
    coverImage: {
      src: '/assets/images/logos/Health Care.jpg',
      alt: 'Health Care Corporate Brand Mark',
    },
    gallery: [
      {
        id: 'hc-1',
        url: '/assets/images/logos/Health Care.jpg',
        alt: 'Health Care Corporate Logo',
        caption: 'Health Care Clinical Network Trademark',
      },
      {
        id: 'hc-2',
        url: '/assets/images/logos/Baby Care.jpg',
        alt: 'Baby Care Maternity & Pediatric Logo',
        caption: 'Baby Care Pediatric & Wellness Identity',
      },
      {
        id: 'hc-3',
        url: '/assets/images/logos/BMS .jpg',
        alt: 'BMS Medical Identity',
        caption: 'BMS Medical Systems Brand Identity',
      },
      {
        id: 'hc-4',
        url: '/assets/images/visting card/Health Care Pharmacy.jpg',
        alt: 'Health Care Pharmacy Corporate Card',
        caption: 'Health Care Pharmacy Business Stationery',
      },
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Brand Guidelines'],
    year: '2024',
    featured: true,
    order: 6,
  },
  {
    id: 'project-07',
    slug: 'executive-stationery',
    title: 'Stationery & Cards',
    category: 'Branding & Identity',
    shortDescription:
      'Tactile business stationery, corporate visiting card architecture, and brand presentation collateral.',
    detailedDescription:
      'An editorial collection of business cards and corporate stationery designed for enterprise leaders and commercial brands. Focuses on premium spatial proportions, contrast, typography, and refined tactile layout aesthetics.',
    coverImage: {
      src: '/assets/images/visting card/vs Frnt.jpg',
      alt: 'Executive Business Card Presentation',
    },
    gallery: [
      {
        id: 'stat-1',
        url: '/assets/images/visting card/vs Frnt.jpg',
        alt: 'Executive Business Card Front',
        caption: 'Executive Corporate Business Card Presentation',
      },
      {
        id: 'stat-2',
        url: '/assets/images/visting card/Boliro Visiting Card.jpg',
        alt: 'Boliro Visiting Card Design',
        caption: 'Boliro Enterprises Corporate Stationery',
      },
      {
        id: 'stat-3',
        url: '/assets/images/visting card/SM Rice Center.jpg',
        alt: 'SM Rice Center Commercial Card',
        caption: 'SM Rice Center Commercial Identity Card',
      },
      {
        id: 'stat-4',
        url: '/assets/images/visting card/8S.jpg',
        alt: '8S Enterprise Stationery System',
        caption: '8S Enterprise Executive Business Card',
      },
    ],
    tools: ['Adobe Illustrator', 'Print Production', 'Typography'],
    year: '2024',
    featured: true,
    order: 7,
  },
];

export const getFeaturedProjects = (): readonly Project[] =>
  projects.filter((project) => project.featured);

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const getProjectsByCategory = (category: string): readonly Project[] =>
  projects.filter((project) => project.category === category);
