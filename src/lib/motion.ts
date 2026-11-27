import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeContext: gsap.Context | null = null;

/**
 * Reusable GSAP + ScrollTrigger choreography for Shubham Palkar Portfolio.
 * Orchestrates:
 * 1. Opening #intro typography + floating 3D creative software cards + pointer depth
 * 2. Smooth scroll transition into #hero video showreel
 * 3. Masked section & card reveals, controlled parallax, lightweight mobile motion,
 *    and strict prefers-reduced-motion compliance.
 */
export function initPortfolioMotion(): () => void {
  if (typeof window === 'undefined') return () => {};
  if (activeContext) {
    activeContext.revert();
    activeContext = null;
  }

  const mm = gsap.matchMedia();

  activeContext = gsap.context(() => {
    // 1. Reduced motion: keep everything immediately visible with zero motion
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(
        '[data-intro-bg], [data-intro-role], [data-intro-title], [data-intro-copy], [data-intro-actions], [data-intro-scroll], [data-software-float], [data-hero-bg], [data-hero-title], [data-hero-role], [data-hero-tagline], [data-hero-actions], [data-hero-reel], [data-hero-scroll], [data-reveal], [data-reveal-item]',
        { clearProps: 'all', opacity: 1, transform: 'none' },
      );
    });

    // 2. Desktop choreography (min-width: 768px)
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const hasIntro = Boolean(document.getElementById('intro'));
      const hasHero = Boolean(document.getElementById('hero'));

      // Opening #intro choreography (non-blocking, crisp 1.4s sequence)
      if (hasIntro) {
        const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        introTl
          .from('[data-intro-bg]', { opacity: 0, duration: 0.65, clearProps: 'opacity' }, 0)
          .from('[data-intro-role]', { y: 14, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' }, 0.08)
          .from(
            '[data-intro-title]',
            { yPercent: 105, opacity: 0, duration: 0.85, ease: 'power4.out', clearProps: 'transform,opacity' },
            0.16,
          )
          .from('[data-intro-copy]', { y: 14, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' }, 0.36)
          .from('[data-intro-actions]', { y: 12, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' }, 0.48)
          .from('[data-intro-scroll]', { y: 10, opacity: 0, duration: 0.5, clearProps: 'transform,opacity' }, 0.62)
          .from(
            '[data-software-float]',
            {
              scale: 0.82,
              opacity: 0,
              z: -90,
              duration: 0.8,
              stagger: 0.06,
              ease: 'back.out(1.3)',
              clearProps: 'opacity,scale',
            },
            0.22,
          );

        // Ambient 3D floating loop for software icons
        const floatCards = gsap.utils.toArray<HTMLElement>('[data-software-float]');
        floatCards.forEach((card, i) => {
          const delay = Number(card.dataset.delay ?? '0');
          const dir = i % 2 === 0 ? 1 : -1;
          gsap.to(card, {
            y: dir * 11,
            rotateY: dir * 7,
            rotateX: -dir * 4,
            duration: 3.2 + (i % 3) * 0.5,
            delay: 0.9 + delay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });

        // Subtle camera-like pointer parallax across #intro 3D stage
        const introEl = document.getElementById('intro');
        if (introEl && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          introEl.addEventListener(
            'pointermove',
            (e: PointerEvent) => {
              const rect = introEl.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              floatCards.forEach((card) => {
                const depth = Number(card.dataset.depth ?? '1');
                gsap.to(card, {
                  x: nx * 24 * depth,
                  rotateY: nx * 12 * depth,
                  rotateX: -ny * 10 * depth,
                  duration: 0.6,
                  ease: 'power2.out',
                  overwrite: 'auto',
                });
              });
            },
            { passive: true },
          );
        }

        // Smooth camera-depth transition as user scrolls from #intro into #hero
        gsap.to('[data-intro-stage]', {
          scale: 0.96,
          yPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: '#intro',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      // Showreel Hero reveal on scroll into #hero
      if (hasHero) {
        gsap.from('[data-hero-reel]', {
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.to('[data-parallax-hero]', {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // Subtle depth on About / Case Study media frames
      gsap.utils.toArray<HTMLElement>('[data-parallax-depth]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // Scroll-linked subtle heading depth
      gsap.utils.toArray<HTMLElement>('.section-heading').forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 10 },
          {
            y: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top 92%',
              end: 'bottom 20%',
              scrub: 0.5,
            },
          },
        );
      });

      // Staggered project card choreography
      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: 18,
          opacity: 0,
          duration: 0.62,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Restrained magnetic pull on primary CTAs (fine pointer only)
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
          const onMove = (e: MouseEvent) => {
            const rect = btn.getBoundingClientRect();
            const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
            const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
            gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: 'power2.out' });
          };
          const onLeave = () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' });
          };
          btn.addEventListener('mousemove', onMove);
          btn.addEventListener('mouseleave', onLeave);
        });
      }
    });

    // 3. Mobile choreography (< 768px): swift entrance, zero heavy 3D parallax
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-intro-role], [data-intro-title], [data-intro-copy], [data-intro-actions], [data-intro-mobile-icons]', {
        y: 12,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 14,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });
    });
  });

  return () => {
    activeContext?.revert();
    mm.revert();
    activeContext = null;
  };
}
