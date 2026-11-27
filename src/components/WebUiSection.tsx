import React, { useState } from 'react';
import { ArrowUpRight, Globe, Monitor, Smartphone, Sparkles } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { PictureReact } from './PictureReact';

interface WebUiSectionProps {
  projects: PortfolioProject[];
}

export const WebUiSection: React.FC<WebUiSectionProps> = ({ projects }) => {
  const [activeProjIdx, setActiveProjIdx] = useState(0);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  const project = projects[activeProjIdx] ?? projects[0];
  const screens = project?.gallery ?? (project ? [project.thumbnail] : []);
  const activeScreen = screens[activeScreenIdx] ?? screens[0];

  if (!project || screens.length === 0) return null;

  const selectProject = (idx: number) => {
    setActiveProjIdx(idx);
    setActiveScreenIdx(0);
  };

  const externalUrl = project.links?.find((l) => l.external);
  const internalLink = project.links?.find((l) => !l.external);

  const urlSlug =
    project.id === 'admall-web-platform'
      ? 'https://admallindia.com/'
      : project.id === 'nivara-portal-ui'
      ? 'http://nivara-properties.local/ (LocalWP Dev)'
      : `equitybiz.portal / ${activeScreenIdx === 2 ? 'agency-crm' : 'advisory'}`;

  const mobileCaptureBase =
    project.id === 'admall-web-platform'
      ? '/media/website-captures/admall/mobile/admall-home-mobile'
      : project.id === 'nivara-portal-ui'
      ? '/media/website-captures/nivara/mobile/nivara-home-mobile'
      : screens[0]?.base ?? activeScreen.base;

  return (
    <div className="space-y-6">
      {/* Project Selector Tabs */}
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Select Web & UI project">
        {projects.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectProject(idx)}
            aria-pressed={idx === activeProjIdx}
            className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm ${
              idx === activeProjIdx
                ? 'btn-editorial-primary shadow-sm'
                : 'border border-token bg-surface-token ink-secondary hover:border-token-strong hover:text-[var(--text-ink)]'
            }`}
          >
            {p.client} — {p.title.split('—').pop()?.trim()}
          </button>
        ))}
      </div>

      <div className="rounded-3xl editorial-surface p-5 sm:p-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-token pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs ink-accent">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>
                {project.client} · {project.role}
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold ink-primary sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed ink-secondary">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {screens.map((sc, idx) => (
              <button
                key={sc.base}
                type="button"
                onClick={() => setActiveScreenIdx(idx)}
                aria-pressed={idx === activeScreenIdx}
                className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  idx === activeScreenIdx
                    ? 'btn-editorial-primary'
                    : 'border border-token bg-elevated-token ink-secondary hover:border-token-strong hover:text-[var(--text-ink)]'
                }`}
              >
                {sc.caption ?? `Screen ${idx + 1}`}
              </button>
            ))}

            {externalUrl && (
              <a
                href={externalUrl.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-token-strong bg-elevated-token px-4 py-2 text-xs font-bold ink-primary transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Globe className="h-3.5 w-3.5 ink-accent" aria-hidden="true" />
                <span>{externalUrl.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {!externalUrl && internalLink && (
              <a
                href={internalLink.href}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-token-strong bg-elevated-token px-4 py-2 text-xs font-bold ink-primary transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Globe className="h-3.5 w-3.5 ink-accent" aria-hidden="true" />
                <span>{internalLink.label}</span>
              </a>
            )}
          </div>
        </div>

        {/* Desktop + Mobile Browser Capture Pair */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* Desktop Frame */}
          <div className="lg:col-span-8">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-xs ink-muted">
              <Monitor className="h-4 w-4 ink-accent" aria-hidden="true" />
              <span>Desktop Viewport — {activeScreen.caption}</span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-token-strong bg-[#0b0e14] shadow-xl">
              <div className="flex items-center gap-2 border-b border-white/10 bg-[#121722] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                <span className="ml-3 rounded-md bg-white/8 px-3 py-0.5 font-mono text-[11px] text-slate-300 truncate">
                  {urlSlug}
                </span>
              </div>
              <PictureReact
                base={activeScreen.base}
                alt={activeScreen.alt}
                sizes="(max-width: 1024px) 100vw, 60vw"
                imgClassName="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Mobile Frame */}
          <div className="mx-auto w-full max-w-[270px] lg:col-span-4">
            <div className="mb-2.5 flex items-center justify-center gap-2 font-mono text-xs ink-muted">
              <Smartphone className="h-4 w-4 ink-accent" aria-hidden="true" />
              <span>Mobile Responsive Preview</span>
            </div>
            <div className="overflow-hidden rounded-[2.2rem] border-4 border-[#1b2230] bg-[#0b0e14] p-2 shadow-xl ring-1 ring-black/15">
              <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-[#242c3d]" />
              <div className="overflow-hidden rounded-[1.6rem] bg-[#121722]">
                <PictureReact
                  base={mobileCaptureBase}
                  alt={`Mobile responsive layout preview for ${project.title}`}
                  sizes="260px"
                  imgClassName={
                    project.id === 'equitybiz-web-platform'
                      ? 'aspect-[9/15] w-full object-cover object-left-top'
                      : 'aspect-[9/17] w-full object-cover object-top'
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stack & Highlight Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-token pt-5">
          <div className="flex flex-wrap gap-2">
            {project.software.map((sw) => (
              <span
                key={sw}
                className="rounded-md border border-token bg-elevated-token px-3 py-1 font-mono text-xs ink-primary"
              >
                {sw}
              </span>
            ))}
          </div>
          <p className="font-mono text-xs ink-muted">{project.highlights[0]}</p>
        </div>
      </div>
    </div>
  );
};
