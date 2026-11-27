import dimensionsMap from '../data/media-dimensions.json';

const rawBase = import.meta.env.BASE_URL || '/';
const normalizedBase = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;

export function withBase(path: string): string {
  if (!path) return '/';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:') || path.startsWith('tel:') || path.startsWith('#')) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  return normalizedBase ? `${normalizedBase}${clean}` : clean;
}

export function getMediaDimensions(basePath: string): { width: number; height: number } {
  const key = basePath.startsWith('/') ? basePath : `/${basePath}`;
  const entry = (dimensionsMap as Record<string, { width: number; height: number }>)[key];
  return entry ?? { width: 1280, height: 720 };
}
