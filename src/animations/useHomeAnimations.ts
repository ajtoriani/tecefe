import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Sem movimento reduzido: tudo anima. Com ele: o CSS já mostra o estado final, com as mãos unidas. */
export function useHomeAnimations(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Hero: entram de fora da tela, desaceleram e só então se tocam.
      gsap.timeline()
        .from('.line>span', { yPercent: 110, duration: 0.9, stagger: 0.12, ease: 'power3.out' })
        .fromTo('.human img', { x: () => -innerWidth * 0.55 }, { x: () => -innerWidth * 0.045, duration: 1.7, ease: 'power3.out' }, 0.15)
        .fromTo('.robot img', { x: () => innerWidth * 0.6 }, { x: () => innerWidth * 0.045, duration: 1.7, ease: 'power3.out' }, 0.15)
        .to('.hand img', { x: 0, duration: 1.2, ease: 'sine.inOut' })
        .fromTo('.glow', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' }, '-=0.1');
      gsap.to('.stage', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(el =>
        gsap.from(el, { y: 28, opacity: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 96%', once: true } }));
      gsap.utils.toArray<HTMLElement>('.float').forEach(el =>
        gsap.fromTo(el, { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, scrub: true } }));
      gsap.to('.gang img', { y: -10, duration: 1.8, stagger: 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    });
    return () => mm.revert();
  }, [root]);
}
