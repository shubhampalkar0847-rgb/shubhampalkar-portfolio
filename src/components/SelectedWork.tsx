import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Film, Layers, X, CheckCircle2, Sparkles } from 'lucide-react';
import type { PortfolioProject, ProjectCategory } from '../types/portfolio';
import { PictureReact } from './PictureReact';
import { withBase } from '../lib/paths';
import { bindDialogDismiss, closeDialogWithTransition } from '../lib/dialog';

interface SelectedWorkProps {
  projects: PortfolioProject[];
}

const CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'vfx', label: 'VFX & Compositing' },
  { id: 'video', label: 'Video & Motion' },
  { id: 'graphic', label: 'Graphic Design' },
  { id: '3d', label: '3D & Digital Art' },
  { id: 'web', label: 'Web & UI' },
];

export const SelectedWork: React.FC<SelectedWorkProps> = ({ projects }) => {
  const [activeCat, setActiveCat] = useState<'all' | ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = useMemo(() => {
    const base = activeCat === 'all' ? projects.filter((p) => p.featured) : projects.filter((p) => p.category === activeCat);
    return base;
  }, [activeCat, projects]);

  useEffect(() => {
    return bindDialogDismiss(dialogRef.current, () => {
      setSelectedProject(null);
      setActiveSlide(0);
    });
  }, []);

  const openProject = (project: PortfolioProject) => {
    setSelectedProject(project);
    setActiveSlide(0);
    requestAnimationFrame(() => {
      dialogRef.current?.showModal();
    });
  };

  const closeProject = () => {
    void closeDialogWithTransition(dialogRef.current);
  };

  return (
    <div>
      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by discipline"
        className="mb-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              aria-pressed={active}
              className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                active
                  ? 'bg-gradient-to-r from-sky-400 to-violet-500 text-slate-950 shadow-lg shadow-sky-500/20'
                  : 'border border-white/10 bg-white/4 text-slate-300 hover:border-white/25 hover:bg-white/8 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Editorial Project Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {filtered.map((project, idx) => {
          const isWide =
            project.featuredSpan === 'wide' || (activeCat === 'all' && idx % 3 === 0);
          const spanClass = isWide ? 'md:col-span-7' : 'md:col-span-5';
          const isHovered = hoveredId === project.id;

          return (
            <article
              key={project.id}
              className={`group relative overflow-hidden rounded-3xl glass-panel transition-transform duration-300 hover:-translate-y-1 ${spanClass}`}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <button
                type="button"
                onClick={() => openProject(project)}
                className="block w-full text-left focus-visible:outline-none"
                aria-label={`Open case study for ${project.title}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                  <PictureReact
                    base={project.thumbnail.base}
                    alt={project.thumbnail.alt}
                    sizes={isWide ? '(max-width: 768px) 100vw, 58vw' : '(max-width: 768px) 100vw, 42vw'}
                    imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Lazy single-active hover preview video */}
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

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d] via-[#07080d]/35 to-transparent"
                  />

                  {/* Top metadata pills */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full glass-pill px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                      {project.categoryLabel}
                    </span>
                    <span className="flex items-center gap-1 rounded-full glass-pill px-2.5 py-1 font-mono text-[11px] text-slate-300">
                      {project.video ? <Film className="h-3 w-3 text-violet-300" aria-hidden="true" /> : <Layers className="h-3 w-3 text-sky-300" aria-hidden="true" />}
                      {project.year}
                    </span>
                  </div>

                  {/* Card Footer */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-sky-300/90">
                          {project.role}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 line-clamp-1 text-sm text-slate-300">
                          {project.subtitle}
                        </p>
                      </div>

                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition group-hover:border-sky-400/60 group-hover:bg-sky-400 group-hover:text-slate-950">
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.software.slice(0, 4).map((sw) => (
                        <span
                          key={sw}
                          className="rounded-md border border-white/10 bg-black/40 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {sw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      {/* Native Modal Case Study Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="case-study-title"
        className="portfolio-dialog"
      >
        {selectedProject && (
          <div className="overflow-hidden rounded-3xl glass-panel">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-sky-300">
                  {selectedProject.categoryLabel} · {selectedProject.year}
                </span>
              </div>
              <button
                type="button"
                onClick={closeProject}
                autoFocus
                aria-label="Close project details"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[82dvh] overflow-y-auto p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
                {/* Media Showcase */}
                <div className="lg:col-span-7">
                  {selectedProject.video ? (
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                      <video
                        key={selectedProject.id}
                        src={withBase(selectedProject.video.src)}
                        poster={withBase(`${selectedProject.video.poster}.webp`)}
                        controls
                        preload="metadata"
                        playsInline
                        className="aspect-video w-full object-contain"
                      />
                    </div>
                  ) : selectedProject.gallery && selectedProject.gallery.length > 0 ? (
                    <div>
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                        <PictureReact
                          base={selectedProject.gallery[activeSlide].base}
                          alt={selectedProject.gallery[activeSlide].alt}
                          priority
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          imgClassName="max-h-[52dvh] w-full object-contain"
                        />
                      </div>
                      {selectedProject.gallery[activeSlide].caption && (
                        <p className="mt-2 font-mono text-xs text-slate-400">
                          {selectedProject.gallery[activeSlide].caption}
                        </p>
                      )}
                      {selectedProject.gallery.length > 1 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {selectedProject.gallery.map((g, i) => (
                            <button
                              key={g.base}
                              type="button"
                              onClick={() => setActiveSlide(i)}
                              className={`overflow-hidden rounded-lg border-2 transition ${
                                i === activeSlide
                                  ? 'border-sky-400'
                                  : 'border-transparent opacity-65 hover:opacity-100'
                              }`}
                            >
                              <PictureReact
                                base={g.base}
                                alt={g.alt}
                                sizes="80px"
                                imgClassName="h-14 w-20 object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                      <PictureReact
                        base={selectedProject.thumbnail.base}
                        alt={selectedProject.thumbnail.alt}
                        priority
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        imgClassName="max-h-[54dvh] w-full object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* Project Metadata */}
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs text-violet-300">
                    {selectedProject.client} · {selectedProject.role}
                  </p>
                  <h1
                    id="case-study-title"
                    className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h1>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {selectedProject.description}
                  </p>

                  <div className="mt-6">
                    <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Pipeline Highlights
                    </h2>
                    <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                      {selectedProject.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Software Used
                    </h2>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedProject.software.map((sw) => (
                        <span
                          key={sw}
                          className="rounded-lg border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-200"
                        >
                          {sw}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProject.credits && (
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Credits
                      </h2>
                      <ul className="mt-2 space-y-1 text-xs text-slate-300">
                        {selectedProject.credits.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
