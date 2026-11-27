import React, { useState } from 'react';
import { Monitor, Smartphone, Sparkles } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { PictureReact } from './PictureReact';

interface WebUiSectionProps {
  projects: PortfolioProject[];
}

export const WebUiSection: React.FC<WebUiSectionProps> = ({ projects }) => {
  const project = projects[0];
  const screens = project?.gallery ?? (project ? [project.thumbnail] : []);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  if (!project || screens.length === 0) return null;
  const activeScreen = screens[activeScreenIdx] ?? screens[0];

  return (
    <div className="rounded-3xl glass-panel p-5 sm:p-8">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-sky-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{project.client} · {project.role}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>
        </div>

        {/* Screen switcher */}
        <div className="flex flex-wrap gap-2">
          {screens.map((sc, idx) => (
            <button
              key={sc.base}
              type="button"
              onClick={() => setActiveScreenIdx(idx)}
              aria-pressed={idx === activeScreenIdx}
              className={`min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition ${
                idx === activeScreenIdx
                  ? 'bg-gradient-to-r from-sky-400 to-violet-500 text-slate-950'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {sc.caption ?? `Screen ${idx + 1}`}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop + Mobile Mockup Pair */}
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
        {/* Desktop Frame */}
        <div className="lg:col-span-8">
          <div className="mb-2.5 flex items-center gap-2 font-mono text-xs text-slate-400">
            <Monitor className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>Desktop Interface — {activeScreen.caption}</span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl">
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-slate-900/90 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 rounded-md bg-white/5 px-3 py-0.5 font-mono text-[11px] text-slate-400">
                equitybiz.portal / {activeScreenIdx === 2 ? 'agency-crm' : 'advisory'}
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
          <div className="mb-2.5 flex items-center justify-center gap-2 font-mono text-xs text-slate-400">
            <Smartphone className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <span>Mobile Responsive Preview</span>
          </div>
          <div className="overflow-hidden rounded-[2.2rem] border-4 border-slate-800 bg-slate-950 p-2 shadow-2xl ring-1 ring-white/10">
            <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-slate-800" />
            <div className="overflow-hidden rounded-[1.6rem] bg-slate-900">
              <PictureReact
                base={screens[0]?.base ?? activeScreen.base}
                alt="Mobile responsive layout preview for EquityBiz advisory"
                sizes="260px"
                imgClassName="aspect-[9/15] w-full object-cover object-left-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Highlights & Stack */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <div className="flex flex-wrap gap-2">
          {project.software.map((sw) => (
            <span
              key={sw}
              className="rounded-md border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-200"
            >
              {sw}
            </span>
          ))}
        </div>
        <p className="font-mono text-xs text-slate-400">
          {project.highlights[0]}
        </p>
      </div>
    </div>
  );
};
