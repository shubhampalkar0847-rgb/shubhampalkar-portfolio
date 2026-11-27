import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react';
import type { MediaImage, PortfolioProject } from '../types/portfolio';
import { PictureReact } from './PictureReact';
import { bindDialogDismiss, closeDialogWithTransition } from '../lib/dialog';

interface GraphicGalleryProps {
  projects: PortfolioProject[];
}

interface GalleryArtwork extends MediaImage {
  projectId: string;
  projectTitle: string;
  client: string;
  software: string[];
}

export const GraphicGallery: React.FC<GraphicGalleryProps> = ({ projects }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeProjectFilter, setActiveProjectFilter] = useState<string>('all');
  const dialogRef = useRef<HTMLDialogElement>(null);

  const artworks = useMemo<GalleryArtwork[]>(() => {
    const items: GalleryArtwork[] = [];
    for (const p of projects) {
      const imgs = p.gallery && p.gallery.length > 0 ? p.gallery : [p.thumbnail];
      imgs.forEach((img) => {
        items.push({
          ...img,
          projectId: p.id,
          projectTitle: p.title,
          client: p.client,
          software: p.software,
        });
      });
    }
    return items;
  }, [projects]);

  const visibleArtworks = useMemo(() => {
    if (activeProjectFilter === 'all') return artworks;
    return artworks.filter((a) => a.projectId === activeProjectFilter);
  }, [activeProjectFilter, artworks]);

  useEffect(() => {
    return bindDialogDismiss(dialogRef.current, () => setSelectedIndex(null));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visibleArtworks.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleArtworks.length) % visibleArtworks.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex, visibleArtworks.length]);

  const openViewer = (index: number) => {
    setSelectedIndex(index);
    requestAnimationFrame(() => {
      dialogRef.current?.showModal();
    });
  };

  const activeItem = selectedIndex !== null ? visibleArtworks[selectedIndex] : null;

  return (
    <div>
      {/* Series Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveProjectFilter('all')}
          aria-pressed={activeProjectFilter === 'all'}
          className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition ${
            activeProjectFilter === 'all'
              ? 'bg-sky-400 text-slate-950'
              : 'border border-white/10 bg-white/4 text-slate-300 hover:bg-white/10'
          }`}
        >
          All Artwork ({artworks.length})
        </button>
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveProjectFilter(p.id)}
            aria-pressed={activeProjectFilter === p.id}
            className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition ${
              activeProjectFilter === p.id
                ? 'bg-sky-400 text-slate-950'
                : 'border border-white/10 bg-white/4 text-slate-300 hover:bg-white/10'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Masonry Artwork Gallery */}
      <div className="masonry-grid">
        {visibleArtworks.map((art, idx) => (
          <figure
            key={`${art.base}-${idx}`}
            className="masonry-item group relative overflow-hidden rounded-2xl glass-panel"
          >
            <button
              type="button"
              onClick={() => openViewer(idx)}
              aria-label={`View full-screen artwork: ${art.caption ?? art.projectTitle}`}
              className="relative block w-full text-left"
            >
              <PictureReact
                base={art.base}
                alt={art.alt}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                imgClassName="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <div className="flex justify-end">
                  <span className="grid h-9 w-9 place-items-center rounded-full glass-pill text-white">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-sky-300">{art.client}</p>
                  <p className="mt-0.5 font-display text-sm font-bold text-white">
                    {art.caption ?? art.projectTitle}
                  </p>
                </div>
              </div>
            </button>
          </figure>
        ))}
      </div>

      {/* Full-Screen Native Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        className="portfolio-dialog"
      >
        {activeItem && selectedIndex !== null && (
          <div className="overflow-hidden rounded-3xl glass-panel">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Images className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <h1 id="lightbox-title" className="font-display text-sm font-bold text-white sm:text-base">
                  {activeItem.caption ?? activeItem.projectTitle}
                </h1>
                <span className="font-mono text-xs text-slate-400">
                  {selectedIndex + 1} / {visibleArtworks.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => void closeDialogWithTransition(dialogRef.current)}
                autoFocus
                aria-label="Close full-screen artwork viewer"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/70 p-4 sm:p-6">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + visibleArtworks.length) % visibleArtworks.length)
                }
                aria-label="Previous artwork"
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full glass-pill text-white transition hover:border-sky-400/60"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <PictureReact
                base={activeItem.base}
                alt={activeItem.alt}
                priority
                sizes="92vw"
                imgClassName="max-h-[72dvh] w-auto max-w-full rounded-xl object-contain"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % visibleArtworks.length)}
                aria-label="Next artwork"
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full glass-pill text-white transition hover:border-sky-400/60"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 text-xs text-slate-300">
              <span>
                {activeItem.projectTitle} · <strong className="text-white">{activeItem.client}</strong>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeItem.software.map((sw) => (
                  <span key={sw} className="rounded bg-white/8 px-2 py-0.5 font-mono text-[11px] text-sky-200">
                    {sw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
