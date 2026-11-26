export type ProjectCategory =
  | 'Branding & Identity'
  | 'Editorial & Print'
  | 'Poster Design'
  | 'Social Media & Marketing'
  | 'Packaging'
  | 'Digital & Web'
  | 'Motion & 3D'
  | 'Other';

export interface ProjectMediaItem {
  readonly id: string;
  readonly url: string;
  readonly alt: string;
  readonly caption?: string;
  readonly width?: number;
  readonly height?: number;
  readonly type?: 'image' | 'video';
}

export interface ProjectClientInfo {
  readonly name?: string;
  readonly industry?: string;
  readonly role?: string;
  readonly deliverable?: string;
}

export interface ProjectExternalLink {
  readonly label: string;
  readonly url: string;
  readonly type?: 'live' | 'behance' | 'dribbble' | 'instagram' | 'figma' | 'other';
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly shortDescription: string;
  readonly detailedDescription: string;
  readonly coverImage: {
    readonly src: string;
    readonly alt: string;
  };
  readonly gallery: readonly ProjectMediaItem[];
  readonly tools: readonly string[];
  readonly year: string | number;
  readonly featured: boolean;
  readonly client?: ProjectClientInfo;
  readonly externalLinks?: readonly ProjectExternalLink[];
  readonly order?: number;
}
