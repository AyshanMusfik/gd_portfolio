import type { Project } from '../types/project';

/**
 * Centralized Project Database
 *
 * NOTE FOR CONTRIBUTORS AND AI AGENTS:
 * Do not invent fake client work, false awards, or fictitious case studies.
 * Add real client and personal graphic design works below following the Project schema.
 */
export const projects: readonly Project[] = [
  // Real projects will be populated during portfolio content population.
  // Template placeholder below indicates data structure for the user:
  {
    id: 'placeholder-project-1',
    slug: 'brand-identity-system-sample',
    title: '[Project Title Placeholder]',
    category: 'Branding & Identity',
    shortDescription:
      '[Short project summary placeholder describing the objective and visual aesthetic.]',
    detailedDescription:
      '[Comprehensive case study narrative detailing the brief, conceptual research, typographic system, grid explorations, and final deliverables.]',
    coverImage: {
      src: '/assets/images/branding/cover-placeholder.webp',
      alt: 'Project cover mockup preview',
    },
    gallery: [
      {
        id: 'img-1',
        url: '/assets/images/branding/cover-placeholder.webp',
        alt: 'Hero brand identity presentation',
        caption: 'Brand overview and stationery application',
      },
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    year: '2024',
    featured: true,
    client: {
      name: '[Client / Studio Name]',
      industry: '[Industry / Sector]',
      role: 'Lead Visual Designer',
      deliverable: 'Visual Identity, Brand Guidelines, Collateral',
    },
    externalLinks: [
      {
        label: 'Behance Case Study',
        url: 'https://behance.net',
        type: 'behance',
      },
    ],
    order: 1,
  },
];

export const getFeaturedProjects = (): readonly Project[] =>
  projects.filter((project) => project.featured);

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const getProjectsByCategory = (category: string): readonly Project[] =>
  projects.filter((project) => project.category === category);
