import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeContext: gsap.Context | null = null;

/**
 * Reusable GSAP + ScrollTrigger choreography for Shubham Palkar Portfolio.
 * Implements the video-led cinematic hero sequence, masked heading reveals,
 * scroll-triggered section & card choreography, controlled parallax,
 * lightweight mobile motion, and strict prefers-reduced-motion compliance.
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
        '[data-hero-bg], [data-hero-title], [data-hero-role], [data-hero-tagline], [data-hero-actions], [data-hero-reel], [data-hero-scroll], [data-reveal], [data-reveal-item]',
        { clearProps: 'all', opacity: 1, transform: 'none' },
      );
    });

    // 2. Desktop choreography (min-width: 768px)
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const hasHero = Boolean(document.getElementById('hero'));
      let alreadyPlayed = false;
      try {
        alreadyPlayed = sessionStorage.getItem('sp-intro-played') === '1';
      } catch {
        alreadyPlayed = false;
      }
      const skipHeroAnim = alreadyPlayed || Boolean(window.location.hash) || window.scrollY > 40;

      if (hasHero && !skipHeroAnim) {
        const heroTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          onComplete: () => {
            try {
              sessionStorage.setItem('sp-intro-played', '1');
            } catch {
              /* storage unavailable */
            }
          },
        });

        // 1. Background reveal -> 2. Masked name typography -> 3. Showreel entrance
        // -> 4. Staggered descriptor & tagline -> 5. CTAs -> 6. Scroll indicator
        heroTl
          .from('[data-hero-bg]', { opacity: 0, duration: 0.7, clearProps: 'opacity' }, 0)
          .from(
            '[data-hero-role]',
            { y: 14, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' },
            0.12,
          )
          .from(
            '[data-hero-title]',
            { yPercent: 105, opacity: 0, duration: 0.9, ease: 'power4.out', clearProps: 'transform,opacity' },
            0.22,
          )
          .from(
            '[data-hero-reel]',
            { scale: 0.95, opacity: 0, duration: 0.95, ease: 'power3.out', clearProps: 'transform,opacity' },
            0.3,
          )
          .from(
            '[data-hero-tagline]',
            { y: 16, opacity: 0, duration: 0.7, clearProps: 'transform,opacity' },
            0.55,
          )
          .from(
            '[data-hero-actions]',
            { y: 14, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' },
            0.72,
          )
          .from(
            '[data-hero-scroll]',
            { y: 10, opacity: 0, duration: 0.55, clearProps: 'transform,opacity' },
            0.9,
          );
      }

      // Controlled hero showreel parallax
      if (hasHero) {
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

    // 3. Mobile choreography (< 768px): swift, clean entrance with zero heavy parallax
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-hero-role], [data-hero-title], [data-hero-tagline], [data-hero-actions], [data-hero-reel]', {
        y: 12,
        opacity: 0,
        duration: 0.52,
        stagger: 0.06,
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
