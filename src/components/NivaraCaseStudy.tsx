import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building,
  CheckCircle2,
  Compass,
  FlaskConical,
  LayoutGrid,
  MapPin,
  Monitor,
  Server,
  Smartphone,
  X,
} from 'lucide-react';
import { nivaraCaseStudy, type NivaraCaptureItem } from '../data/nivara';
import { bindDialogDismiss, closeDialogWithTransition } from '../lib/dialog';
import { PictureReact } from './PictureReact';

type NivaraTab = 'desktop' | 'sections' | 'mobile';

export const NivaraCaseStudy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NivaraTab>('desktop');
  const [selectedId, setSelectedId] = useState<string>('nivara-home-desktop');
  const [lightboxItem, setLightboxItem] = useState<NivaraCaptureItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleCaptures = useMemo(
    () => nivaraCaseStudy.captures.filter((item) => item.viewport === activeTab),
    [activeTab],
  );

  const activeCapture = useMemo(
    () => visibleCaptures.find((item) => item.id === selectedId) ?? visibleCaptures[0],
    [visibleCaptures, selectedId],
  );

  useEffect(() => {
    if (!visibleCaptures.some((c) => c.id === selectedId) && visibleCaptures[0]) {
      setSelectedId(visibleCaptures[0].id);
    }
  }, [activeTab, visibleCaptures, selectedId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      void closeDialogWithTransition(dialog);
    }
  }, [lightboxItem]);

  useEffect(() => {
    return bindDialogDismiss(dialogRef.current, () => setLightboxItem(null));
  }, []);

  return (
    <div className="rounded-[2rem] border border-[#1E293B] bg-[#F8FAFC] text-[#0F172A] shadow-2xl overflow-hidden">
      {/* Top Architectural Header — Distinct Slate + Sky-Blue identity */}
      <div className="bg-[#0F172A] text-[#FFFFFF] px-6 py-8 md:px-12 md:py-10 border-b-4 border-[#0EA5E9]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FFFFFF]">
                <Server className="w-3.5 h-3.5" aria-hidden="true" />
                {nivaraCaseStudy.environmentLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#334155] bg-[#1E293B] px-3 py-1 font-mono text-xs text-[#7DD3FC]">
                {nivaraCaseStudy.localUrl}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#334155] bg-[#1E293B] px-3 py-1 text-xs text-[#CBD5E1]">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                {nivaraCaseStudy.regionFocus}
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-[#FFFFFF]">
              {nivaraCaseStudy.brand}
            </h3>
            <p className="text-sm md:text-base font-medium text-[#7DD3FC]">
              {nivaraCaseStudy.subtitle}
            </p>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              {nivaraCaseStudy.overview}
            </p>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#1E293B] p-5 lg:w-80 shrink-0 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              Environment & Status
            </div>
            <p className="text-xs text-[#E2E8F0] leading-relaxed">
              Inspected unmodified on LocalWP WordPress server (<code className="text-[#7DD3FC]">nivara-properties.local</code>).
              Not yet deployed publicly—showcased via verified browser screenshots.
            </p>
            <p className="text-[11px] font-semibold text-[#94A3B8]">
              Role: {nivaraCaseStudy.role}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 md:p-10 lg:p-12 space-y-10 bg-[#FFFFFF]">
        {/* Track Record Metrics Extracted from WordPress Site */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {nivaraCaseStudy.trackRecordStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-center"
            >
              <p className="text-2xl md:text-3xl font-bold text-[#0F172A]">
                {stat.value.split('+')[0]}
                <span className="text-[#0284C7]">{stat.value.includes('+') ? '+' : ''}</span>
                {stat.value.includes('Cr') && <span className="text-base text-[#0284C7]"> Cr</span>}
              </p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* UI Architecture & Completed vs Dev Test Data Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nivaraCaseStudy.architectureFeatures.map((feat) => (
              <div
                key={feat.number}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#0F172A] px-2.5 py-0.5 font-mono text-xs font-bold text-[#38BDF8]">
                      {feat.number}
                    </span>
                    <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[10px] font-bold text-[#0369A1]">
                      {feat.status}
                    </span>
                  </div>
                  <h4 className="mt-3 text-base font-bold text-[#0F172A]">{feat.title}</h4>
                  <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">{feat.summary}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#0F172A] text-[#FFFFFF] p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              Design Direction & Deliverables
            </div>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              {nivaraCaseStudy.designDirection}
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-[#1E293B]">
              {nivaraCaseStudy.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-[#E2E8F0]">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Genuine Browser Screenshot Explorer */}
        <div data-reveal className="rounded-2xl border-2 border-[#0F172A] bg-[#F8FAFC] p-5 md:p-7 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                <Building className="w-4 h-4" aria-hidden="true" />
                Genuine LocalWP Browser Captures
              </span>
              <h4 className="text-xl md:text-2xl font-bold text-[#0F172A] mt-1">
                WordPress Desktop, Section & Mobile Interface Showcase
              </h4>
            </div>

            <div className="inline-flex rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-1">
              {(
                [
                  { id: 'desktop', label: 'Desktop Pages (4)', icon: Monitor },
                  { id: 'sections', label: 'UI Sections (4)', icon: LayoutGrid },
                  { id: 'mobile', label: 'Mobile (3)', icon: Smartphone },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#0F172A] text-[#FFFFFF]'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              {visibleCaptures.map((cap) => (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setSelectedId(cap.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                    activeCapture?.id === cap.id
                      ? 'border-[#0284C7] bg-[#FFFFFF] shadow-sm'
                      : 'border-[#E2E8F0] bg-[#FFFFFF]/70 hover:border-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-bold uppercase tracking-wider text-[#0284C7]">
                      {cap.dataState}
                    </span>
                    <span className="font-mono text-[#64748B]">{cap.viewportLabel}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#0F172A]">{cap.title}</p>
                </button>
              ))}
            </div>

            {activeCapture && (
              <div className="lg:col-span-8 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] overflow-hidden shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0F172A] px-4 py-2.5 text-xs text-[#FFFFFF]">
                  <span className="font-mono text-[#7DD3FC] truncate">{activeCapture.routeLabel}</span>
                  <div className="flex items-center gap-3">
                    <span className="rounded bg-[#1E293B] px-2 py-0.5 text-[11px] text-[#E2E8F0]">
                      {activeCapture.dataState}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(activeCapture)}
                      className="rounded-md bg-[#0284C7] px-2.5 py-1 text-[11px] font-bold text-[#FFFFFF] hover:bg-[#0EA5E9] cursor-pointer"
                    >
                      Expand Capture
                    </button>
                  </div>
                </div>
                <div
                  className={`bg-[#E2E8F0] p-3 flex justify-center ${
                    activeCapture.viewport === 'mobile' ? 'max-h-[540px]' : ''
                  }`}
                >
                  <PictureReact
                    base={activeCapture.mediaBase}
                    alt={activeCapture.alt}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    imgClassName={
                      activeCapture.viewport === 'mobile'
                        ? 'h-[480px] w-auto rounded-xl border-4 border-[#0F172A] object-contain shadow-lg'
                        : 'w-full h-auto rounded-lg object-cover shadow-sm'
                    }
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-[#E2E8F0] bg-[#FFFFFF] text-xs text-[#334155]">
                  {activeCapture.caption}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-label={lightboxItem?.title ?? 'Nivara Properties WordPress preview'}
        className="portfolio-dialog"
      >
        {lightboxItem && (
          <div className="flex flex-col max-h-[92vh] overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] shadow-2xl">
            <div className="flex items-center justify-between gap-4 bg-[#0F172A] px-5 py-4 text-[#FFFFFF]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#38BDF8]">
                  {lightboxItem.dataState} · {lightboxItem.viewportLabel}
                </span>
                <h5 className="text-base md:text-lg font-bold">{lightboxItem.title}</h5>
              </div>
              <button
                type="button"
                onClick={() => void closeDialogWithTransition(dialogRef.current)}
                className="rounded-full bg-[#1E293B] p-2 text-[#FFFFFF] hover:bg-[#0284C7] transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-[#F1F5F9] p-4 md:p-6 flex items-center justify-center">
              <PictureReact
                base={lightboxItem.mediaBase}
                alt={lightboxItem.alt}
                sizes="90vw"
                priority
                imgClassName="max-h-[72vh] w-auto object-contain rounded-lg shadow-md"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E2E8F0] text-xs text-[#334155]">
              {lightboxItem.caption}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
