export type ProjectCategory =
  | 'vfx'
  | 'video'
  | 'graphic'
  | '3d'
  | 'web';

export interface MediaImage {
  /** Base path without extension inside /media/... (serves .avif + .webp) */
  base: string;
  alt: string;
  caption?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  role: string;
  client: string;
  featured?: boolean;
  featuredSpan?: 'wide' | 'tall' | 'standard';
  thumbnail: MediaImage;
  previewVideo?: string;
  video?: {
    src: string;
    poster: string;
    duration: string;
  };
  gallery?: MediaImage[];
  beforeAfter?: {
    before: MediaImage;
    after: MediaImage;
    beforeLabel: string;
    afterLabel: string;
  };
  description: string;
  credits?: string[];
  software: string[];
  highlights: string[];
  links?: {
    label: string;
    href: string;
    external?: boolean;
  }[];
  /** Optional 3D interactive geometry mode for 3D gallery showcase */
  threePreset?: 'spacecraft' | 'terrain' | 'isometric' | 'automotive';
}

export interface ProfileData {
  name: string;
  fullName: string;
  tagline: string;
  heroHeadline: string;
  roles: string[];
  location: string;
  email: string;
  phone: string;
  resumePath: string;
  portrait: MediaImage;
  bio: string[];
  experience: {
    role: string;
    company: string;
    period: string;
    duration: string;
    highlights: string[];
  }[];
  education: {
    title: string;
    institution: string;
    score?: string;
  }[];
  softwareGroups: {
    group: string;
    items: { name: string; focus: string }[];
  }[];
  capabilities: {
    title: string;
    description: string;
    icon: string;
  }[];
  socials: {
    label: string;
    href: string;
    handle: string;
    platform: 'email' | 'linkedin' | 'instagram' | 'phone';
    configured: boolean;
  }[];
}
