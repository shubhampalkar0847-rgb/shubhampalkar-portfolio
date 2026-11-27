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
          prev === null ? null : (prev - 1 + visibleArtworks.length) % visibleArtworks.length,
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
  const leadArtwork = visibleArtworks[0];
  const masonryArtworks = visibleArtworks.slice(1);

  return (
    <div className="space-y-8">
      {/* Series Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveProjectFilter('all')}
          aria-pressed={activeProjectFilter === 'all'}
          className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
            activeProjectFilter === 'all'
              ? 'btn-editorial-primary'
              : 'border border-token bg-surface-token ink-secondary hover:border-token-strong hover:text-[var(--text-ink)]'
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
            className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              activeProjectFilter === p.id
                ? 'btn-editorial-primary'
                : 'border border-token bg-surface-token ink-secondary hover:border-token-strong hover:text-[var(--text-ink)]'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Editorial Feature Plate */}
      {leadArtwork && (
        <figure className="overflow-hidden rounded-2xl editorial-surface">
          <button
            type="button"
            onClick={() => openViewer(0)}
            aria-label={`View full-screen artwork: ${leadArtwork.caption ?? leadArtwork.projectTitle}`}
            className="group grid w-full grid-cols-1 text-left lg:grid-cols-12 cursor-pointer"
          >
            <div className="relative overflow-hidden bg-[#0c0f17] lg:col-span-8">
              <PictureReact
                base={leadArtwork.base}
                alt={leadArtwork.alt}
                sizes="(max-width: 1024px) 100vw, 66vw"
                imgClassName="max-h-[480px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
              />
            </div>
            <div className="flex flex-col justify-between p-6 lg:col-span-4 lg:p-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest ink-accent">
                  Lead Artwork · {leadArtwork.client}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold ink-primary">
                  {leadArtwork.caption ?? leadArtwork.projectTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed ink-secondary sm:text-sm">
                  {leadArtwork.alt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-token pt-4">
                <span className="font-mono text-xs ink-muted">
                  {leadArtwork.software.join(' · ')}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold ink-accent">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  Lightbox
                </span>
              </div>
            </div>
          </button>
        </figure>
      )}

      {/* Masonry Artwork Wall */}
      {masonryArtworks.length > 0 && (
        <div className="masonry-grid">
          {masonryArtworks.map((art, offsetIdx) => {
            const actualIndex = offsetIdx + 1;
            return (
              <figure
                key={`${art.base}-${actualIndex}`}
                className="masonry-item group relative overflow-hidden rounded-2xl border border-token bg-surface-token"
              >
                <button
                  type="button"
                  onClick={() => openViewer(actualIndex)}
                  aria-label={`View full-screen artwork: ${art.caption ?? art.projectTitle}`}
                  className="relative block w-full text-left cursor-pointer"
                >
                  <div className="overflow-hidden bg-[#0c0f17]">
                    <PictureReact
                      base={art.base}
                      alt={art.alt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      imgClassName="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-token px-4 py-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider ink-accent truncate">
                        {art.client}
                      </p>
                      <p className="mt-0.5 truncate font-display text-sm font-bold ink-primary">
                        {art.caption ?? art.projectTitle}
                      </p>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-token bg-elevated-token ink-primary transition group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      )}

      {/* Full-Screen Native Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        className="portfolio-dialog"
      >
        {activeItem && selectedIndex !== null && (
          <div className="overflow-hidden rounded-3xl editorial-surface">
            <div className="flex items-center justify-between border-b border-token px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Images className="h-4 w-4 ink-accent" aria-hidden="true" />
                <h1 id="lightbox-title" className="font-display text-sm font-bold ink-primary sm:text-base">
                  {activeItem.caption ?? activeItem.projectTitle}
                </h1>
                <span className="font-mono text-xs ink-muted">
                  {selectedIndex + 1} / {visibleArtworks.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void closeDialogWithTransition(dialogRef.current)}
                autoFocus
                aria-label="Close lightbox"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-token-strong bg-elevated-token ink-primary hover:border-[var(--accent)] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-[#090b10] p-4 sm:p-6">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + visibleArtworks.length) % visibleArtworks.length)
                }
                aria-label="Previous artwork"
                className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#090b10]/80 text-white border border-white/20 backdrop-blur-md transition hover:border-sky-400 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <PictureReact
                base={activeItem.base}
                alt={activeItem.alt}
                priority
                sizes="92vw"
                imgClassName="max-h-[72dvh] w-auto object-contain rounded-lg"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % visibleArtworks.length)}
                aria-label="Next artwork"
                className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#090b10]/80 text-white border border-white/20 backdrop-blur-md transition hover:border-sky-400 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-token px-5 py-3 text-xs ink-secondary">
              <span>{activeItem.client} — {activeItem.projectTitle}</span>
              <span className="font-mono ink-muted">{activeItem.software.join(' · ')}</span>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
