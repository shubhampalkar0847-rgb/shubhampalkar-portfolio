import React, { useState } from 'react';
import { MoveHorizontal, Layers, Play, CheckCircle2 } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { PictureReact } from './PictureReact';
import { withBase } from '../lib/paths';

interface VfxSectionProps {
  projects: PortfolioProject[];
}

export const VfxSection: React.FC<VfxSectionProps> = ({ projects }) => {
  const comparables = projects.filter((p) => p.beforeAfter);
  const [selectedId, setSelectedId] = useState<string>(comparables[0]?.id ?? projects[0]?.id ?? '');
  const [splitPct, setSplitPct] = useState<number>(52);
  const [activeVideoId, setActiveVideoId] = useState<string>(
    projects.find((p) => p.video)?.id ?? '',
  );

  const activeCompare = comparables.find((p) => p.id === selectedId) ?? comparables[0];
  const videoBreakdowns = projects.filter((p) => p.video);
  const activeVideoProj = videoBreakdowns.find((p) => p.id === activeVideoId) ?? videoBreakdowns[0];

  return (
    <div className="space-y-10">
      {/* Interactive Before / After Optical Wipe */}
      {activeCompare && activeCompare.beforeAfter && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl editorial-surface p-3 sm:p-4">
              {/* Shot selector */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex flex-wrap gap-2">
                  {comparables.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setSplitPct(50);
                      }}
                      aria-pressed={item.id === activeCompare.id}
                      className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        item.id === activeCompare.id
                          ? 'btn-editorial-primary'
                          : 'border border-token bg-elevated-token ink-secondary hover:border-token-strong hover:text-[var(--text-ink)]'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] ink-muted">
                  Drag slider or use arrow keys
                </span>
              </div>

              {/* Optical Wipe Viewport */}
              <div
                data-cursor="drag"
                className="relative aspect-video w-full touch-pan-y select-none overflow-hidden rounded-2xl bg-[#07090e]"
              >
                <PictureReact
                  base={activeCompare.beforeAfter.after.base}
                  alt={activeCompare.beforeAfter.after.alt}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  draggable={false}
                  imgClassName="h-full w-full object-cover"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <PictureReact
                    base={activeCompare.beforeAfter.before.base}
                    alt={activeCompare.beforeAfter.before.alt}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    draggable={false}
                    imgClassName="h-full w-full object-cover"
                  />
                </div>

                {/* High-contrast optical plate pills */}
                <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#090b10]/85 border border-white/15 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                  BEFORE · {activeCompare.beforeAfter.beforeLabel}
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#090b10]/85 border border-sky-400/50 px-3 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-md">
                  AFTER · {activeCompare.beforeAfter.afterLabel}
                </span>

                {/* Vertical Wipe Handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-sky-300"
                  style={{ left: `${splitPct}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-sky-300 bg-[#090b10]/95 text-sky-300 shadow-lg">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                <label className="sr-only" htmlFor="vfx-compare-slider">
                  Before and after comparison split percentage
                </label>
                <input
                  id="vfx-compare-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={splitPct}
                  onChange={(e) => setSplitPct(Number(e.target.value))}
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            </div>
          </div>

          {/* Active Shot Technical Breakdown */}
          <div className="flex flex-col justify-between rounded-3xl editorial-surface p-6 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs ink-accent">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>{activeCompare.role}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold ink-primary">
                {activeCompare.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed ink-secondary">
                {activeCompare.description}
              </p>

              <ul className="mt-5 space-y-2.5 text-xs leading-relaxed ink-primary sm:text-sm">
                {activeCompare.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 ink-accent" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-token pt-4">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider ink-muted">
                Compositing Pipeline
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeCompare.software.map((sw) => (
                  <span
                    key={sw}
                    className="rounded-md border border-token bg-elevated-token px-2.5 py-1 font-mono text-xs ink-primary"
                  >
                    {sw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Nuke & Silhouette Breakdown Tapes */}
      {activeVideoProj && activeVideoProj.video && (
        <div className="rounded-3xl editorial-surface p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider ink-accent">
                Nuke &amp; Silhouette FX Breakdown Tapes
              </p>
              <h3 className="mt-1 font-display text-xl font-bold ink-primary sm:text-2xl">
                {activeVideoProj.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {videoBreakdowns.map((vb) => (
                <button
                  key={vb.id}
                  type="button"
                  onClick={() => setActiveVideoId(vb.id)}
                  aria-pressed={vb.id === activeVideoProj.id}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    vb.id === activeVideoProj.id
                      ? 'btn-editorial-primary'
                      : 'border border-token bg-elevated-token ink-secondary hover:border-token-strong hover:text-[var(--text-ink)]'
                  }`}
                >
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>{vb.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-token bg-[#06080c]">
            <video
              key={activeVideoProj.id}
              src={withBase(activeVideoProj.video.src)}
              poster={withBase(`${activeVideoProj.video.poster}.webp`)}
              controls
              preload="none"
              playsInline
              className="aspect-video max-h-[54dvh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
