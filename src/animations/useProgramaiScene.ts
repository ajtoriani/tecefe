import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Entradas rápidas (≈0,5 s) assim que o conteúdo se aproxima da tela. Tudo é revertido ao sair da página. */
export function useProgramaiScene(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const at = (t: Element | string, start = 'top 96%') => ({ trigger: t, start, once: true });
      // Hero: o conteúdo já aparece de imediato; os códigos entram por último, bem leves.
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.p-label', { y: 14, opacity: 0, duration: 0.45 }, 0)
        .from('.p-hero h1 .line>span', { yPercent: 110, duration: 0.6, stagger: 0.08 }, 0.05)
        .from('.p-lead', { y: 16, opacity: 0, duration: 0.5 }, 0.2)
        .from('.p-hero .btn', { y: 16, opacity: 0, duration: 0.5 }, 0.28)
        .from('.p-mascot', { y: 50, opacity: 0, scale: 0.94, duration: 0.8, transformOrigin: '50% 100%' }, 0.1)
        .from('.code', { opacity: 0, y: 10, duration: 0.8, stagger: 0.08, ease: 'power2.out' }, 0.5)
        .add(() => {
          gsap.to('.p-mascot', { y: -9, rotation: 1, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 100%' });
          gsap.utils.toArray<HTMLElement>('.code').forEach((c, i) => gsap.to(c, { y: i % 2 ? 8 : -8, x: i % 2 ? -5 : 5, duration: 6 + i, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
        }, '>-0.2');
      const path = root.current!.querySelector<SVGPathElement>('.p-hero em path');
      if (path) { const len = path.getTotalLength(); gsap.set(path, { strokeDasharray: len, strokeDashoffset: len }); gsap.to(path, { strokeDashoffset: 0, duration: 0.7, delay: 0.5, ease: 'power2.inOut' }); }
      // Seções: títulos, pilares, painel, áreas e convite.
      gsap.utils.toArray<HTMLElement>('.p-title,.p-sub,.p-start p').forEach(t => gsap.from(t, { y: 22, opacity: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: at(t) }));
      const underline = root.current!.querySelector<SVGPathElement>('.p-start h2 path');
      if (underline) { const len = underline.getTotalLength(); gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len }); gsap.to(underline, { strokeDashoffset: 0, duration: 0.7, delay: 0.25, ease: 'power2.inOut', scrollTrigger: at('.p-start') }); }
      gsap.from('.pillar', { y: 28, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', scrollTrigger: at('.pillars') });
      gsap.timeline({ scrollTrigger: at('.live-panel', 'top 94%'), defaults: { ease: 'power2.out' } })
        .from('.live-panel', { y: 30, opacity: 0, duration: 0.5 })
        .from('.live-art', { x: -30, opacity: 0, duration: 0.55 }, 0.05)
        .from('.live-text li', { x: 16, opacity: 0, duration: 0.4, stagger: 0.07 }, 0.2);
      gsap.from('.tags li', { y: 14, opacity: 0, scale: 0.96, duration: 0.4, stagger: 0.05, ease: 'power2.out', scrollTrigger: at('.tags') });
      gsap.timeline({ scrollTrigger: at('.cinvite-panel', 'top 94%'), defaults: { ease: 'power2.out' } })
        .from('.cinvite-panel', { y: 36, opacity: 0, duration: 0.55 })
        .from('.ci-mascots img', { y: 40, opacity: 0, scale: 0.92, duration: 0.55, stagger: 0.08, transformOrigin: '50% 100%' }, 0.1)
        .from('.ci-copy>*', { y: 16, opacity: 0, duration: 0.45, stagger: 0.07 }, 0.15);
    });
    return () => mm.revert();
  }, [root]);
}
