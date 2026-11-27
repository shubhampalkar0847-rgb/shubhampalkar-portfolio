import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive floating 3D compositor prism & orbital node field.
 * Uses pure Three.js with DPR clamping, IntersectionObserver pausing,
 * and prefers-reduced-motion compliance for peak desktop & mobile performance.
 */
export const HeroScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let isVisible = true;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const getSize = () => ({
      w: container.clientWidth || window.innerWidth,
      h: container.clientHeight || window.innerHeight,
    });

    const { w: width, h: height } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Lighting — electric cyan & violet studio rim rig
    const ambient = new THREE.AmbientLight('#8ab4f8', 0.55);
    const keyLight = new THREE.DirectionalLight('#38bdf8', 2.8);
    keyLight.position.set(4, 5, 5);
    const rimLight = new THREE.DirectionalLight('#a855f7', 2.4);
    rimLight.position.set(-5, -3, 3);
    const corePoint = new THREE.PointLight('#60a5fa', 3.2, 12);
    corePoint.position.set(0, 0, 1.5);
    scene.add(ambient, keyLight, rimLight, corePoint);

    const rig = new THREE.Group();
    const isDesktop = width >= 900;
    rig.position.set(isDesktop ? 1.85 : 0, isDesktop ? 0.1 : -0.35, 0);
    scene.add(rig);

    // Inner faceted crystalline core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0f172a'),
      emissive: new THREE.Color('#1d4ed8'),
      emissiveIntensity: 0.45,
      roughness: 0.14,
      metalness: 0.72,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    // Outer holographic wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#38bdf8'),
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rig.add(cageMesh);

    // Orbiting telemetry rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.015, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#38bdf8'),
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    rig.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.55, 0.012, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#8b5cf6'),
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.2);
    rig.add(ring2);

    // Orbiting floating nodes (lightweight instanced spheres)
    const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodeMat = new THREE.MeshBasicMaterial({ color: '#7dd3fc' });
    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const n = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / 6) * Math.PI * 2;
      n.position.set(Math.cos(angle) * 2.15, Math.sin(angle) * 0.55, Math.sin(angle) * 2.15);
      rig.add(n);
      nodes.push(n);
    }

    // Subtle background star/ember dust
    const particleCount = isDesktop ? 160 : 80;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: '#7dd3fc',
      size: 0.032,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Interactive pointer parallax
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.65;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const { w, h } = getSize();
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      const desktop = w >= 900;
      rig.position.set(desktop ? 1.95 : 0, desktop ? 0.05 : -0.35, 0);
    };
    window.addEventListener('resize', onResize, { passive: true });
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!renderer) return;
      if (isVisible) {
        const t = clock.getElapsedTime();
        if (!reducedMotion) {
          currentX += (targetX - currentX) * 0.05;
          currentY += (targetY - currentY) * 0.05;

          coreMesh.rotation.y = t * 0.28 + currentX * 1.1;
          coreMesh.rotation.x = t * 0.16 - currentY * 0.9;
          cageMesh.rotation.y = -t * 0.18 + currentX * 0.7;
          cageMesh.rotation.z = t * 0.12;
          ring1.rotation.z = t * 0.22;
          ring2.rotation.z = -t * 0.16;
          rig.position.y = (container.clientWidth >= 900 ? 0.1 : -0.35) + Math.sin(t * 1.1) * 0.12;
          particles.rotation.y = t * 0.03;

          nodes.forEach((n, idx) => {
            const a = t * 0.45 + (idx / nodes.length) * Math.PI * 2;
            n.position.set(Math.cos(a) * 2.15, Math.sin(a * 1.5) * 0.5, Math.sin(a) * 2.15);
            n.rotation.y = t * 1.2;
          });
        }
        renderer.render(scene, camera);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  );
};
