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
  experiencePeriod?: 'design-solution' | 'admall' | 'independent';
  featured?: boolean;
  featuredSpan?: 'wide' | 'tall' | 'standard';
  thumbnail: MediaImage;
  previewVideo?: string;
  video?: {
    src: string;
    poster: string;
    duration: string;
  };
  additionalVideos?: {
    src: string;
    poster: string;
    label: string;
  }[];
  gallery?: MediaImage[];
  beforeAfter?: {
    before: MediaImage;
    after: MediaImage;
    beforeLabel: string;
    afterLabel: string;
  };
  brief?: string;
  description: string;
  outcome?: string;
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
  shortPositioning: string;
  supportingText: string;
  introTransitionLine: string;
  heroHeadline: string;
  roles: string[];
  location: string;
  email: string;
  phone: string;
  resumePath: string;
  portrait: MediaImage;
  heroCameraPortrait: MediaImage;
  bio: string[];
  experience: {
    id: string;
    role: string;
    company: string;
    period: string;
    editableNote?: string;
    summary: string;
    contributions: string[];
    linkedProjectIds: string[];
  }[];
  education: {
    title: string;
    score?: string;
  }[];
  creativeSoftware: string[];
  creativeDisciplines: string[];
  socials: {
    label: string;
    href: string;
    handle: string;
    platform: 'email' | 'instagram' | 'phone';
    configured: boolean;
  }[];
}
