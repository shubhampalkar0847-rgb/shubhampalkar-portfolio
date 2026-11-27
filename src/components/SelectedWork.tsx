import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Film, Layers } from 'lucide-react';
import type { PortfolioProject, ProjectCategory } from '../types/portfolio';
import { PictureReact } from './PictureReact';
import { withBase } from '../lib/paths';

interface SelectedWorkProps {
  projects: PortfolioProject[];
}

const CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Featured Work' },
  { id: '3d', label: '3D & Product Turntables' },
  { id: 'graphic', label: 'Graphic & Branding' },
  { id: 'video', label: 'Video & Motion' },
  { id: 'vfx', label: 'VFX & Compositing' },
  { id: 'web', label: 'Web & UI' },
];

const FEATURED_PRIORITY: Record<string, number> = {
  'mayhcoo-bottle-turntable': 1,
  'admall-web-platform': 2,
  'admall-brand-brochure-system': 3,
  'design-solutions-rakhi-film': 4,
  'nivara-portal-ui': 5,
  'equitybiz-web-platform': 6,
  'nuke-warzone-composite': 7,
  'silhouette-roto-pipeline': 8,
  'showreel-2026': 9,
  'isometric-house-3d': 10,
  'admall-brand-film-motion': 11,
};

export const SelectedWork: React.FC<SelectedWorkProps> = ({ projects }) => {
  const [activeCat, setActiveCat] = useState<'all' | ProjectCategory>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (activeCat === 'all') {
      return projects
        .filter((p) => p.featured)
        .sort((a, b) => (FEATURED_PRIORITY[a.id] ?? 99) - (FEATURED_PRIORITY[b.id] ?? 99));
    }
    return projects.filter((p) => p.category === activeCat);
  }, [activeCat, projects]);

  return (
    <div>
      {/* Category Filter Rail */}
      <div
        role="group"
        aria-label="Filter projects by discipline"
        className="mb-10 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              aria-pressed={active}
              className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition cursor-pointer sm:text-sm ${
                active
                  ? 'btn-titanium-primary'
                  : 'border border-token bg-surface-token ink-secondary hover:border-token-strong hover:ink-primary'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Large Image-Led Editorial Grid Linking Directly to Dedicated Case Study Routes */}
      <div data-reveal-group className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12">
        {filtered.map((project, idx) => {
          const patternIdx = idx % 4;
          const isWide =
            project.featuredSpan === 'wide' || patternIdx === 0 || patternIdx === 3;
          const spanClass = isWide ? 'md:col-span-7' : 'md:col-span-5';
          const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[4/3] md:aspect-[5/4]';
          const isHovered = hoveredId === project.id;

          return (
            <article
              key={project.id}
              data-reveal-item
              data-cursor={project.previewVideo ? 'video' : 'card'}
              className={`group flex flex-col ${spanClass}`}
              style={{ perspective: '900px' }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseMove={(e) => {
                if (typeof window === 'undefined') return;
                if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                const frame = e.currentTarget.querySelector<HTMLElement>('[data-tilt-frame]');
                if (frame) {
                  frame.style.transform = `rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
                }
              }}
              onMouseLeave={(e) => {
                setHoveredId(null);
                const frame = e.currentTarget.querySelector<HTMLElement>('[data-tilt-frame]');
                if (frame) {
                  frame.style.transform = 'rotateX(0deg) rotateY(0deg)';
                }
              }}
            >
              <a
                href={withBase(`/projects/${project.id}/`)}
                className="flex flex-1 flex-col text-left focus-visible:outline-none"
                aria-label={`Open full case study for ${project.title}`}
              >
                <div
                  data-tilt-frame
                  className={`relative w-full overflow-hidden rounded-2xl border border-token bg-[#08090d] transition-transform duration-300 ease-out ${aspectClass}`}
                >
                  <PictureReact
                    base={project.thumbnail.base}
                    alt={project.thumbnail.alt}
                    sizes={
                      isWide
                        ? '(max-width: 768px) 100vw, 58vw'
                        : '(max-width: 768px) 100vw, 42vw'
                    }
                    imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {project.previewVideo && isHovered && (
                    <video
                      src={withBase(project.previewVideo)}
                      muted
                      loop
                      playsInline
                      autoPlay
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    />
                  )}

                  <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#08090d]/75 border border-white/15 backdrop-blur-md px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#f5f6f8]">
                      {project.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#08090d]/75 border border-white/15 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] text-[#c6cbd2]">
                      {project.video ? (
                        <Film className="h-3 w-3 text-sky-400" aria-hidden="true" />
                      ) : (
                        <Layers className="h-3 w-3 text-sky-400" aria-hidden="true" />
                      )}
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Editorial Footer Typography */}
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-token pt-3.5">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider ink-accent truncate">
                      {project.client} · {project.role}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-tight ink-primary transition-colors group-hover:ink-accent sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed ink-secondary">
                      {project.subtitle}
                    </p>
                  </div>

                  <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-token-strong bg-elevated-token ink-primary transition-all group-hover:border-sky-400 group-hover:bg-[var(--btn-primary-bg)] group-hover:text-[var(--btn-primary-ink)]">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
};
