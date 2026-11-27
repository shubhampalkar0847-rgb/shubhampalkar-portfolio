import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  ExternalLink,
  Film,
  Layers,
  Monitor,
  Palette,
  Play,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { admallCaseStudy, type AdmallArtworkCategory } from '../data/admall';
import { bindDialogDismiss, closeDialogWithTransition } from '../lib/dialog';
import { withBase } from '../lib/paths';
import { PictureReact } from './PictureReact';

type GalleryFilter = 'all' | AdmallArtworkCategory;
type CaptureViewport = 'desktop' | 'mobile';

interface LightboxState {
  title: string;
  label: string;
  mediaBase: string;
  alt: string;
  note: string;
}

export const AdmallCaseStudy: React.FC = () => {
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [captureViewport, setCaptureViewport] = useState<CaptureViewport>('desktop');
  const [activeCaptureId, setActiveCaptureId] = useState<string>('admall-home-desktop');
  const [lightboxItem, setLightboxItem] = useState<LightboxState | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const allArtwork = useMemo(
    () => [...admallCaseStudy.brochures, ...admallCaseStudy.selectedArtwork],
    [],
  );

  const filteredArtwork = useMemo(
    () => (galleryFilter === 'all' ? allArtwork : allArtwork.filter((item) => item.category === galleryFilter)),
    [allArtwork, galleryFilter],
  );

  const visibleCaptures = useMemo(
    () => admallCaseStudy.websiteCaptures.filter((c) => c.viewport === captureViewport),
    [captureViewport],
  );

  const activeCapture = useMemo(
    () => visibleCaptures.find((c) => c.id === activeCaptureId) ?? visibleCaptures[0],
    [visibleCaptures, activeCaptureId],
  );

  useEffect(() => {
    if (!visibleCaptures.some((c) => c.id === activeCaptureId) && visibleCaptures[0]) {
      setActiveCaptureId(visibleCaptures[0].id);
    }
  }, [captureViewport, visibleCaptures, activeCaptureId]);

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

  const handleVideoPlay = (id: string) => {
    Object.entries(videoRefs.current).forEach(([key, vid]) => {
      if (key !== id && vid && !vid.paused) vid.pause();
    });
  };

  return (
    <div className="rounded-[2rem] border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] shadow-2xl overflow-hidden">
      {/* 1. BRAND INTRODUCTION — Solid Navy #0B1F4D + Signal Orange #F97316, ZERO gradients */}
      <div className="bg-[#0B1F4D] text-[#FFFFFF] px-6 py-8 md:px-12 md:py-12 border-b-4 border-[#F97316]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FFFFFF]">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                01 · Brand Introduction
              </span>
              <span className="inline-flex items-center rounded-full border border-[#3B5998] bg-[#132C66] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#E2E8F0]">
                Founder: {admallCaseStudy.founder}
              </span>
              <span className="inline-flex items-center rounded-full border border-[#3B5998] bg-[#132C66] px-3.5 py-1 text-xs font-semibold text-[#E2E8F0]">
                {admallCaseStudy.location}
              </span>
            </div>

            <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-[#FFFFFF]">
              {admallCaseStudy.brand}
            </h3>
            <p className="text-xs md:text-sm font-bold uppercase tracking-[0.28em] text-[#F97316]">
              {admallCaseStudy.tagline}
            </p>
            <p className="text-sm md:text-base text-[#E2E8F0] leading-relaxed max-w-3xl">
              {admallCaseStudy.brandStatement}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#CBD5E1]">
              <span className="rounded-lg bg-[#132C66] border border-[#24438A] px-3 py-1.5 font-medium text-[#FFFFFF]">
                My Role: {admallCaseStudy.role}
              </span>
              <span className="rounded-lg bg-[#132C66] border border-[#24438A] px-3 py-1.5 font-mono text-[#FDBA74]">
                {admallCaseStudy.footerTagline}
              </span>
            </div>
          </div>

          {/* Exact Official Untouched Logo Box */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-3">
            <div className="w-full max-w-[290px] rounded-2xl bg-[#FFFFFF] p-6 border-2 border-[#E2E8F0] flex flex-col items-center justify-center shadow-lg">
              <img
                src={withBase(admallCaseStudy.logoOfficialPng)}
                alt="ADMALL INDIA exact official brand logo"
                width={320}
                height={238}
                className="w-44 h-auto object-contain"
                loading="lazy"
                decoding="async"
              />
              <span className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-[#0B1F4D]">
                Official Untouched Logo Asset
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Body on Crisp Light Surfaces */}
      <div className="p-6 md:p-10 lg:p-12 space-y-12 bg-[#FFFFFF]">
        {/* 2. BRAND IDENTITY & 3. WEBSITE DESIGN ARCHITECTURE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 md:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B1F4D]">
                <Palette className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                02 · Brand Identity System
              </span>
              <span className="rounded-md bg-[#0B1F4D] px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFFFF]">
                Zero Gradients
              </span>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              {admallCaseStudy.creativeDirection}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {admallCaseStudy.palette.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-2.5"
                >
                  <span
                    className="w-10 h-10 rounded-lg border border-[#CBD5E1] shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#0F172A] truncate">
                      {swatch.name} <span className="font-mono text-[#64748B]">{swatch.hex}</span>
                    </p>
                    <p className="text-[11px] text-[#475569] leading-tight line-clamp-2">{swatch.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. WEBSITE DESIGN & DEVELOPMENT */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 md:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B1F4D]">
                <Monitor className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                03 · Website Design & Development
              </span>
              <span className="rounded-md bg-[#F97316] px-2.5 py-0.5 text-[11px] font-bold text-[#FFFFFF]">
                Live: admallindia.com
              </span>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              Designed and implemented the digital storefront architecture pairing a crisp light navigation rail,
              positioning statement hero, interactive 5-pillar services showcase, client work portfolio, lead capture
              form, and mobile sticky Call / WhatsApp conversion bar.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">Verified Stack</p>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">Astro & Responsive Web Build</p>
                <p className="mt-0.5 text-[11px] text-[#475569]">Backed up in local AdMall repo & WordPress migration package</p>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">Client Case Studies</p>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">Ghungroo & COMBO JUMBO</p>
                <p className="mt-0.5 text-[11px] text-[#475569]">Featured directly on the live agency portfolio page</p>
              </div>
            </div>
            <div className="rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2 bg-[#0B1F4D] text-[#FFFFFF] text-[11px]">
                <span className="font-mono">admallindia.com/ (Actual Live Capture)</span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: 'ADMALL INDIA — Live Desktop Homepage',
                      label: 'Genuine Browser Capture · 1440×900',
                      mediaBase: '/media/website-captures/admall/desktop/admall-home-desktop',
                      alt: 'Genuine browser capture of ADMALL INDIA live homepage',
                      note: 'Captured directly from https://admallindia.com/ desktop viewport.',
                    })
                  }
                  className="text-[#F97316] hover:underline font-semibold cursor-pointer"
                >
                  Inspect Fullscreen
                </button>
              </div>
              <PictureReact
                base="/media/website-captures/admall/desktop/admall-home-desktop"
                alt="ADMALL INDIA live homepage capture on desktop"
                sizes="(max-width: 1024px) 100vw, 45vw"
                imgClassName="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4. DIGITAL MARKETING & CAMPAIGNS */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
                04 · Digital Marketing & Actual Service Pillars
              </span>
              <h4 className="text-xl md:text-2xl font-bold text-[#0B1F4D] mt-1">
                Company Services &amp; Shubham’s Creative Contribution
              </h4>
            </div>
            <p className="text-xs text-[#475569] max-w-md">
              ADMALL INDIA’s 5 company service areas founded by Paresh Trivedi—paired with visual collateral, videos, AI visuals, and web assets contributed by Shubham Palkar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {admallCaseStudy.servicePillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col justify-between hover:border-[#F97316] transition-colors"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#0B1F4D] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F97316]">
                    {pillar.number}
                  </span>
                  <h5 className="mt-3 text-base font-bold text-[#0F172A]">{pillar.title}</h5>
                  <p className="mt-2 text-xs text-[#475569] leading-relaxed">{pillar.summary}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex flex-wrap gap-1.5">
                  {pillar.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-md bg-[#FFFFFF] border border-[#CBD5E1] px-2 py-0.5 text-[10px] font-semibold text-[#0B1F4D]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {admallCaseStudy.liveCampaignHighlights.map((item) => (
              <div key={item.client} className="rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">{item.scope}</p>
                <p className="mt-1 text-base font-bold text-[#0B1F4D]">{item.client}</p>
                <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. SOCIAL MEDIA CREATIVES */}
        <div className="space-y-5">
          <div className="border-b border-[#E2E8F0] pb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
              05 · Social Media Creatives
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-[#0B1F4D] mt-1">
              Performance Lead-Gen Posts, Growth Frameworks & Festive Campaigns
            </h4>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {admallCaseStudy.selectedArtwork
              .filter((art) => art.category === 'social')
              .map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: art.title,
                      label: art.categoryLabel,
                      mediaBase: art.mediaBase,
                      alt: art.alt,
                      note: art.note,
                    })
                  }
                  className="group text-left rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden hover:border-[#F97316] transition-all cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#FFFFFF]">
                    <PictureReact
                      base={art.mediaBase}
                      alt={art.alt}
                      sizes="(max-width: 768px) 50vw, 25vw"
                      imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                      {art.categoryLabel}
                    </span>
                    <p className="mt-1 text-xs font-bold text-[#0F172A] line-clamp-2">{art.title}</p>
                  </div>
                </button>
              ))}
          </div>
        </div>

        {/* 6. VIDEO AND MULTIMEDIA PRODUCTION */}
        <div className="space-y-5 rounded-2xl bg-[#0B1F4D] p-6 md:p-8 text-[#FFFFFF]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-b border-[#24438A] pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F97316]">
                <Film className="w-4 h-4" aria-hidden="true" />
                06 · Video & Multimedia Production
              </span>
              <h4 className="text-xl md:text-2xl font-bold text-[#FFFFFF] mt-1">
                Brand Strategy Films, Promo Spots & Vertical Growth Reels
              </h4>
            </div>
            <span className="text-xs text-[#CBD5E1]">Click play individually (lazy-loaded streaming)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {admallCaseStudy.videos.map((video) => (
              <div
                key={video.id}
                className="rounded-2xl border border-[#24438A] bg-[#132C66] p-4 flex flex-col justify-between space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F97316] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF]">
                    <Play className="w-3 h-3" aria-hidden="true" />
                    {video.format}
                  </span>
                </div>
                <div className="rounded-xl overflow-hidden bg-[#071433] border border-[#24438A]">
                  <video
                    ref={(el) => {
                      videoRefs.current[video.id] = el;
                    }}
                    src={withBase(video.src)}
                    poster={withBase(`${video.posterBase}.webp`)}
                    controls
                    preload="none"
                    playsInline
                    onPlay={() => handleVideoPlay(video.id)}
                    className={`w-full ${video.aspectClass} object-cover`}
                  />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#FFFFFF]">{video.title}</h5>
                  <p className="mt-1 text-xs text-[#CBD5E1] leading-relaxed">{video.description}</p>
                  <p className="mt-2 text-[11px] font-medium text-[#FDBA74]">{video.credits}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7. BROCHURES AND CORPORATE COLLATERAL */}
        <div className="space-y-5">
          <div className="border-b border-[#E2E8F0] pb-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F97316]">
              <Layers className="w-4 h-4" aria-hidden="true" />
              07 · Brochures & Corporate Collateral
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-[#0B1F4D] mt-1">
              6-Page Official Corporate Profile & Partner Presentation Deck
            </h4>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {admallCaseStudy.brochures.map((sheet) => (
              <button
                key={sheet.id}
                type="button"
                onClick={() =>
                  setLightboxItem({
                    title: sheet.title,
                    label: sheet.categoryLabel,
                    mediaBase: sheet.mediaBase,
                    alt: sheet.alt,
                    note: sheet.note,
                  })
                }
                className="group text-left rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden hover:border-[#0B1F4D] transition-all cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#FFFFFF]">
                  <PictureReact
                    base={sheet.mediaBase}
                    alt={sheet.alt}
                    sizes="(max-width: 768px) 50vw, 16vw"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-2.5">
                  <p className="text-[11px] font-bold text-[#0F172A] line-clamp-2">{sheet.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 8. SELECTED CAMPAIGN ARTWORK */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F97316]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                08 · Selected Campaign Artwork
              </span>
              <h4 className="text-xl md:text-2xl font-bold text-[#0B1F4D] mt-1">
                Filterable AdMall Design Archive ({filteredArtwork.length} Items)
              </h4>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter AdMall artwork">
              {(
                [
                  { id: 'all', label: 'All Artwork' },
                  { id: 'campaign', label: 'Campaigns & Events' },
                  { id: 'social', label: 'Social & Growth' },
                  { id: 'brochure', label: 'Brochures' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGalleryFilter(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    galleryFilter === tab.id
                      ? 'bg-[#0B1F4D] text-[#FFFFFF]'
                      : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredArtwork.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() =>
                  setLightboxItem({
                    title: art.title,
                    label: art.categoryLabel,
                    mediaBase: art.mediaBase,
                    alt: art.alt,
                    note: art.note,
                  })
                }
                className="group text-left rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden hover:border-[#F97316] transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC]">
                  <PictureReact
                    base={art.mediaBase}
                    alt={art.alt}
                    sizes="(max-width: 768px) 100vw, 25vw"
                    imgClassName="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                      {art.categoryLabel}
                    </span>
                    <h5 className="mt-1 text-sm font-bold text-[#0F172A] line-clamp-2">{art.title}</h5>
                    <p className="mt-1.5 text-xs text-[#475569] line-clamp-2">{art.note}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 9. ACTUAL WEBSITE PREVIEW (Genuine Desktop + Mobile Browser Captures) */}
        <div data-reveal className="rounded-2xl border-2 border-[#0B1F4D] bg-[#F8FAFC] p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#CBD5E1] pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
                09 · Actual Website Preview (Genuine Browser Captures)
              </span>
              <h4 className="text-xl md:text-2xl font-bold text-[#0B1F4D] mt-1">
                Verified Render of https://admallindia.com/
              </h4>
            </div>
            <div className="inline-flex rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-1">
              <button
                type="button"
                onClick={() => setCaptureViewport('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors ${
                  captureViewport === 'desktop'
                    ? 'bg-[#0B1F4D] text-[#FFFFFF]'
                    : 'text-[#475569] hover:text-[#0B1F4D]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                Desktop (6)
              </button>
              <button
                type="button"
                onClick={() => setCaptureViewport('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors ${
                  captureViewport === 'mobile'
                    ? 'bg-[#F97316] text-[#FFFFFF]'
                    : 'text-[#475569] hover:text-[#0B1F4D]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                Mobile (3)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              {visibleCaptures.map((cap) => (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveCaptureId(cap.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                    activeCapture?.id === cap.id
                      ? 'border-[#F97316] bg-[#FFFFFF] shadow-sm'
                      : 'border-[#E2E8F0] bg-[#FFFFFF]/70 hover:border-[#0B1F4D]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[#F97316]">{cap.sectionTag}</span>
                    <span className="font-mono text-[#64748B]">{cap.viewportLabel}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#0F172A]">{cap.title}</p>
                </button>
              ))}
            </div>

            {activeCapture && (
              <div className="lg:col-span-8 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] overflow-hidden shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0B1F4D] px-4 py-2.5 text-xs text-[#FFFFFF]">
                  <span className="font-mono">{activeCapture.routeLabel}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[#CBD5E1]">{activeCapture.viewportLabel}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          title: activeCapture.title,
                          label: `Genuine Website Capture · ${activeCapture.viewportLabel}`,
                          mediaBase: activeCapture.mediaBase,
                          alt: activeCapture.alt,
                          note: activeCapture.caption,
                        })
                      }
                      className="rounded-md bg-[#F97316] px-2.5 py-1 text-[11px] font-bold text-[#FFFFFF] hover:bg-[#EA580C] cursor-pointer"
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

        {/* 10. VISIT OFFICIAL WEBSITE CTA */}
        <div className="rounded-2xl bg-[#0B1F4D] px-6 py-7 md:px-10 md:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t-4 border-[#F97316]">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
              10 · Official Website & Brand Platform
            </span>
            <h4 className="text-xl md:text-2xl font-bold text-[#FFFFFF]">
              Explore ADMALL INDIA Live at admallindia.com
            </h4>
            <p className="text-xs md:text-sm text-[#CBD5E1]">
              Founder: {admallCaseStudy.founder} · {admallCaseStudy.contactEmail} · {admallCaseStudy.contactPhone}
            </p>
          </div>
          <a
            href={admallCaseStudy.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-3.5 text-sm font-bold text-[#FFFFFF] hover:bg-[#EA580C] transition-colors shrink-0"
          >
            Visit Official Website
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-label={lightboxItem?.title ?? 'AdMall India visual preview'}
        className="portfolio-dialog"
      >
        {lightboxItem && (
          <div className="flex flex-col max-h-[92vh] overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] shadow-2xl">
            <div className="flex items-center justify-between gap-4 bg-[#0B1F4D] px-5 py-4 text-[#FFFFFF]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
                  {lightboxItem.label}
                </span>
                <h5 className="text-base md:text-lg font-bold">{lightboxItem.title}</h5>
              </div>
              <button
                type="button"
                onClick={() => void closeDialogWithTransition(dialogRef.current)}
                className="rounded-full bg-[#132C66] p-2 text-[#FFFFFF] hover:bg-[#F97316] transition-colors cursor-pointer"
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
              {lightboxItem.note}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
