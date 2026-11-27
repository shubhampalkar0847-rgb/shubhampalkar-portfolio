import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Eye, Film, RotateCw, X } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { PictureReact } from './PictureReact';
import { withBase } from '../lib/paths';
import { bindDialogDismiss, closeDialogWithTransition } from '../lib/dialog';

interface ThreeDGalleryProps {
  projects: PortfolioProject[];
}

type PresetKind = 'spacecraft' | 'isometric' | 'terrain' | 'automotive';

export const ThreeDGallery: React.FC<ThreeDGalleryProps> = ({ projects }) => {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [preset, setPreset] = useState<PresetKind>('isometric');
  const [wireframe, setWireframe] = useState(false);
  const [zoomDist, setZoomDist] = useState(5.2);
  const zoomRef = useRef(5.2);
  const [activeModalProject, setActiveModalProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    zoomRef.current = zoomDist;
  }, [zoomDist]);

  useEffect(() => {
    return bindDialogDismiss(dialogRef.current, () => setActiveModalProject(null));
  }, []);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = host.clientWidth || 500;
    const height = host.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 1.4, 5.2);
    camera.lookAt(0, 0, 0);

    const amb = new THREE.AmbientLight('#94a3b8', 0.9);
    const key = new THREE.DirectionalLight('#38bdf8', 2.4);
    key.position.set(4, 6, 4);
    const fill = new THREE.DirectionalLight('#60a5fa', 1.4);
    fill.position.set(-4, 2, -3);
    scene.add(amb, key, fill);

    const grid = new THREE.GridHelper(6, 12, '#38bdf8', '#1e293b');
    grid.position.y = -1.25;
    scene.add(grid);

    const group = new THREE.Group();
    scene.add(group);

    const solidMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      metalness: 0.65,
      roughness: 0.25,
      wireframe,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0284c7',
      emissiveIntensity: 0.4,
      metalness: 0.4,
      roughness: 0.2,
      wireframe,
    });
    const secondaryMat = new THREE.MeshStandardMaterial({
      color: '#64748b',
      metalness: 0.5,
      roughness: 0.3,
      wireframe,
    });

    if (preset === 'isometric') {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.1, 1.7), solidMat);
      base.position.y = -0.35;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.55, 0.95, 4), accentMat);
      roof.position.y = 0.68;
      roof.rotation.y = Math.PI / 4;
      const porch = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.55, 0.65), secondaryMat);
      porch.position.set(0, -0.62, 1.05);
      group.add(base, roof, porch);
    } else if (preset === 'spacecraft') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.65, 2.3), solidMat);
      const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.4, 0.7), accentMat);
      cockpit.position.set(0, 0.12, 1.15);
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.75), solidMat);
      wingL.position.set(0, 0.05, -0.2);
      const podL = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 1.25, 10), secondaryMat);
      podL.rotation.x = Math.PI / 2;
      podL.position.set(-0.85, -0.05, -0.15);
      const podR = podL.clone();
      podR.position.x = 0.85;
      group.add(hull, cockpit, wingL, podL, podR);
    } else if (preset === 'terrain') {
      const geo = new THREE.PlaneGeometry(3.4, 3.4, 24, 24);
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const dist = Math.sqrt(x * x + z * z);
        const h = Math.max(0, 1.35 - dist * 0.68) + Math.sin(x * 3.1) * Math.cos(z * 2.8) * 0.28;
        pos.setY(i, h - 0.85);
      }
      geo.computeVertexNormals();
      const terrain = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: '#38bdf8',
          emissive: '#0c4a6e',
          emissiveIntensity: 0.3,
          flatShading: true,
          wireframe: wireframe || true,
        }),
      );
      group.add(terrain);
    } else {
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 2.6), solidMat);
      chassis.position.y = -0.35;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.42, 1.25), accentMat);
      cabin.position.set(0, 0.08, -0.1);
      const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.18, 16);
      wheelGeo.rotateZ(Math.PI / 2);
      [
        [-0.72, -0.55, 0.82],
        [0.72, -0.55, 0.82],
        [-0.72, -0.55, -0.82],
        [0.72, -0.55, -0.82],
      ].forEach(([wx, wy, wz]) => {
        const w = new THREE.Mesh(wheelGeo, secondaryMat);
        w.position.set(wx, wy, wz);
        group.add(w);
      });
      group.add(chassis, cabin);
    }

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = 0.5;
    let rotX = 0.08;
    let isVisible = true;
    let rafId = 0;

    const renderOnce = () => {
      if (!renderer) return;
      camera.position.z = zoomRef.current;
      group.rotation.y = rotY;
      group.rotation.x = rotX;
      renderer.render(scene, camera);
    };

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      rotY += (e.clientX - prevX) * 0.012;
      rotX = Math.max(-0.55, Math.min(0.65, rotX + (e.clientY - prevY) * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
      if (reducedMotion) renderOnce();
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    const onResize = () => {
      if (!host || !renderer) return;
      const w = host.clientWidth || 500;
      const h = host.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderOnce();
    };
    window.addEventListener('resize', onResize, { passive: true });

    renderOnce();

    const renderLoop = () => {
      if (!renderer || reducedMotion) return;
      if (isVisible) {
        if (!isDragging) {
          rotY += 0.0055;
        }
        renderOnce();
      }
      rafId = requestAnimationFrame(renderLoop);
    };
    if (!reducedMotion) {
      rafId = requestAnimationFrame(renderLoop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer?.dispose();
      dom.remove();
    };
  }, [preset, wireframe]);

  const openModal = (p: PortfolioProject) => {
    setActiveModalProject(p);
    requestAnimationFrame(() => dialogRef.current?.showModal());
  };

  return (
    <div className="space-y-8">
      {/* Interactive 3D Viewport Bar */}
      <div className="grid grid-cols-1 gap-6 overflow-hidden rounded-3xl editorial-surface p-4 sm:p-6 lg:grid-cols-12">
        <div
          data-cursor="drag"
          className="relative h-72 overflow-hidden rounded-2xl border border-token bg-[#090b10] sm:h-88 lg:col-span-7"
        >
          <div ref={canvasHostRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full bg-[#090b10]/80 border border-white/15 px-3 py-1 font-mono text-[11px] text-sky-300 backdrop-blur-md">
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Drag to Orbit 3D Study</span>
          </div>
          <div className="absolute right-3 bottom-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoomDist((z) => Math.max(3.4, Number((z - 0.6).toFixed(1))))}
              aria-label="Zoom in 3D study"
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-[#090b10]/85 font-mono text-sm text-white backdrop-blur-md transition hover:border-sky-400 cursor-pointer"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setZoomDist((z) => Math.min(7.2, Number((z + 0.6).toFixed(1))))}
              aria-label="Zoom out 3D study"
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-[#090b10]/85 font-mono text-sm text-white backdrop-blur-md transition hover:border-sky-400 cursor-pointer"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setZoomDist(5.2)}
              aria-label="Reset 3D zoom"
              className="rounded-lg border border-white/15 bg-[#090b10]/85 px-2.5 h-8 font-mono text-[10px] uppercase tracking-wider text-sky-300 backdrop-blur-md transition hover:border-sky-400 cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider ink-accent">
              Interactive WebGL Viewport
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold ink-primary">
              3D Geometry &amp; Topology Inspector
            </h3>
            <p className="mt-2 text-sm leading-relaxed ink-secondary">
              Inspect lightweight real-time study blockouts representing Shubham’s
              Maya and Blender workflows, then explore full high-res renders and
              turntables below.
            </p>

            <div className="mt-5">
              <span className="font-mono text-[11px] uppercase tracking-wider ink-muted">
                Scene Study
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    ['isometric', 'Isometric House'],
                    ['spacecraft', 'Dropship Hull'],
                    ['terrain', 'Alpine Terrain'],
                    ['automotive', 'Figaro Study'],
                  ] as [PresetKind, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPreset(id)}
                    aria-pressed={preset === id}
                    className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      preset === id
                        ? 'btn-editorial-primary'
                        : 'border border-token bg-elevated-token ink-secondary hover:border-token-strong hover:text-[var(--text-ink)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-token pt-4">
            <span className="font-mono text-xs ink-muted">Shading Mode</span>
            <button
              type="button"
              onClick={() => setWireframe((w) => !w)}
              aria-pressed={wireframe}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                wireframe
                  ? 'btn-editorial-primary'
                  : 'border border-token-strong bg-elevated-token ink-primary hover:border-[var(--accent)]'
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{wireframe ? 'Wireframe Active' : 'Toggle Wireframe'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Render Showcases Grid */}
      <div data-reveal-group className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.id}
            data-reveal-item
            className="group overflow-hidden rounded-3xl editorial-surface transition-transform duration-300 hover:-translate-y-0.5"
          >
            <button
              type="button"
              onClick={() => openModal(p)}
              className="block w-full text-left cursor-pointer"
              aria-label={`Inspect 3D render showcase: ${p.title}`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090b10]">
                <PictureReact
                  base={p.thumbnail.base}
                  alt={p.thumbnail.alt}
                  sizes="(max-width: 768px) 100vw, 48vw"
                  imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#090b10]/80 border border-white/15 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                  {p.video ? (
                    <Film className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  )}
                  {p.video ? 'Turntable' : 'Inspect Render'}
                </span>
              </div>
              <div className="border-t border-token p-5">
                <p className="font-mono text-xs ink-accent">{p.software.join(' · ')}</p>
                <h3 className="mt-1 font-display text-xl font-bold ink-primary group-hover:text-[var(--accent)] transition-colors">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs ink-secondary sm:text-sm">{p.subtitle}</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* 3D Showcase Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="three-modal-title"
        className="portfolio-dialog"
      >
        {activeModalProject && (
          <div className="overflow-hidden rounded-3xl editorial-surface">
            <div className="flex items-center justify-between border-b border-token px-5 py-4">
              <h1 id="three-modal-title" className="font-display text-lg font-bold ink-primary">
                {activeModalProject.title}
              </h1>
              <button
                type="button"
                onClick={() => void closeDialogWithTransition(dialogRef.current)}
                autoFocus
                aria-label="Close 3D render showcase"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-token-strong bg-elevated-token ink-primary hover:border-[var(--accent)] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[82dvh] overflow-y-auto p-5 sm:p-6">
              {activeModalProject.video ? (
                <video
                  src={withBase(activeModalProject.video.src)}
                  poster={withBase(`${activeModalProject.video.poster}.webp`)}
                  controls
                  playsInline
                  className="aspect-video w-full rounded-2xl bg-[#06080c] object-contain"
                />
              ) : (
                <div className="space-y-4">
                  {(activeModalProject.gallery ?? [activeModalProject.thumbnail]).map((img) => (
                    <figure
                      key={img.base}
                      className="overflow-hidden rounded-2xl border border-token bg-[#090b10]"
                    >
                      <PictureReact
                        base={img.base}
                        alt={img.alt}
                        priority
                        sizes="90vw"
                        imgClassName="max-h-[60dvh] w-full object-contain"
                      />
                      {img.caption && (
                        <figcaption className="border-t border-white/10 px-4 py-2 font-mono text-xs text-slate-300">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
              <p className="mt-4 text-sm leading-relaxed ink-secondary">
                {activeModalProject.description}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
