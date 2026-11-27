import React, { useState } from 'react';
import { Clapperboard, Clock, Play, Users } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { PictureReact } from './PictureReact';
import { withBase } from '../lib/paths';

interface VideoMotionSectionProps {
  projects: PortfolioProject[];
}

export const VideoMotionSection: React.FC<VideoMotionSectionProps> = ({ projects }) => {
  const [activeId, setActiveId] = useState<string>(projects[0]?.id ?? '');
  const activeProject = projects.find((p) => p.id === activeId) ?? projects[0];

  if (!activeProject || !activeProject.video) return null;

  return (
    <div className="space-y-6">
      {/* Main Screening Stage — Single Active Video Player */}
      <div className="overflow-hidden rounded-3xl editorial-surface">
        <div className="relative aspect-video w-full bg-[#06080c]">
          <video
            key={activeProject.id}
            src={withBase(activeProject.video.src)}
            poster={withBase(`${activeProject.video.poster}.webp`)}
            controls
            preload="none"
            playsInline
            className="h-full w-full object-contain"
          >
            <p>Video playback is unavailable in this browser.</p>
          </video>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs ink-accent">
              <span className="inline-flex items-center gap-1.5">
                <Clapperboard className="h-4 w-4" aria-hidden="true" />
                {activeProject.client}
              </span>
              <span aria-hidden="true">·</span>
              <span className="ink-secondary">{activeProject.role}</span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-bold ink-primary sm:text-3xl">
              {activeProject.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed ink-secondary sm:text-base">
              {activeProject.description}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-token pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider ink-muted">Runtime</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-token-strong bg-elevated-token px-3 py-1 font-mono text-xs font-semibold ink-primary">
                <Clock className="h-3.5 w-3.5 ink-accent" aria-hidden="true" />
                {activeProject.video.duration}
              </span>
            </div>

            {activeProject.credits && (
              <div className="flex items-start gap-2 text-xs ink-secondary">
                <Users className="mt-0.5 h-4 w-4 shrink-0 ink-accent" aria-hidden="true" />
                <span>{activeProject.credits.join(' · ')}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {activeProject.software.map((sw) => (
                <span
                  key={sw}
                  className="rounded-md border border-token bg-elevated-token px-2.5 py-1 font-mono text-[11px] ink-primary"
                >
                  {sw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Reel & Filmstrip Selector */}
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-wider ink-muted">
          Screening Queue ({projects.length} Productions)
        </p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((item, idx) => {
            const isActive = item.id === activeProject.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isActive}
                className={`group flex items-center gap-3.5 rounded-2xl border p-3 text-left transition cursor-pointer ${
                  isActive
                    ? 'border-[var(--accent)] bg-elevated-token shadow-sm'
                    : 'border-token bg-surface-token hover:border-token-strong'
                }`}
              >
                <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl bg-[#090b10]">
                  <PictureReact
                    base={item.thumbnail.base}
                    alt={item.thumbnail.alt}
                    sizes="120px"
                    imgClassName="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 grid place-items-center bg-black/35">
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full ${
                        isActive ? 'btn-editorial-primary' : 'bg-black/65 text-white'
                      }`}
                    >
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider ink-accent">
                    0{idx + 1} · {item.video?.duration} · {item.client}
                  </p>
                  <h4 className="mt-0.5 truncate font-display text-sm font-bold ink-primary">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 line-clamp-1 text-xs ink-muted">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
