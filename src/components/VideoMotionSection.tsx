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
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main Theater Player — single video instance so multiple videos never autoplay */}
      <div className="lg:col-span-8">
        <div className="overflow-hidden rounded-3xl glass-panel">
          <div className="relative aspect-video w-full bg-black">
            <video
              key={activeProject.id}
              src={withBase(activeProject.video.src)}
              poster={withBase(`${activeProject.video.poster}.webp`)}
              controls
              preload="none"
              playsInline
              className="h-full w-full object-contain"
            />
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-sky-300">
                <Clapperboard className="h-4 w-4" aria-hidden="true" />
                <span>{activeProject.client}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.role}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                <Clock className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                {activeProject.video.duration}
              </span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {activeProject.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {activeProject.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              {activeProject.credits && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Users className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{activeProject.credits.join(' · ')}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {activeProject.software.map((sw) => (
                  <span
                    key={sw}
                    className="rounded-md border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] text-violet-200"
                  >
                    {sw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist Selector */}
      <div className="flex flex-col gap-3.5 lg:col-span-4">
        <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
          Select Reel or Film ({projects.length})
        </p>

        {projects.map((item) => {
          const isActive = item.id === activeProject.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              aria-pressed={isActive}
              className={`group flex items-center gap-3.5 rounded-2xl p-3 text-left transition ${
                isActive
                  ? 'glass-panel border-sky-400/60 ring-1 ring-sky-400/40'
                  : 'border border-white/8 bg-white/3 hover:border-white/20 hover:bg-white/6'
              }`}
            >
              <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl bg-slate-900">
                <PictureReact
                  base={item.thumbnail.base}
                  alt={item.thumbnail.alt}
                  sizes="140px"
                  imgClassName="h-full w-full object-cover"
                />
                <div className="absolute inset-0 grid place-items-center bg-black/35">
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-full ${
                      isActive ? 'bg-sky-400 text-slate-950' : 'bg-black/60 text-white'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] text-sky-300">
                  {item.video?.duration} · {item.client}
                </p>
                <h4 className="mt-0.5 truncate font-display text-sm font-bold text-white sm:text-base">
                  {item.title}
                </h4>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">
                  {item.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
