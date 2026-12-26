import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Narrativa: a necessidade chega, o laboratório a recebe e as conexões se formam. */
export function useLabScene(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const wires = gsap.utils.toArray<SVGPathElement>('.wire');
      gsap.set(wires, { strokeDasharray: 1, strokeDashoffset: 1, autoAlpha: 0 });
      const draw = (i: number, d: number) => gsap.timeline().set(wires[i], { autoAlpha: 1 }).to(wires[i], { strokeDashoffset: 0, duration: d, ease: 'power1.inOut' });
      const pop = { scale: 0, opacity: 0, transformOrigin: '50% 50%', ease: 'back.out(1.5)', duration: 0.45 };
      gsap.timeline({ scrollTrigger: { trigger: '.lab-art', start: 'top 90%', once: true } })
        .from('.node', { ...pop, stagger: 0.06 })
        .add(draw(2, 0.4)).add(draw(3, 0.15))
        .from('.shape', { ...pop, stagger: 0.08 }, '-=0.1')
        .add(draw(0, 0.8), '-=0.3').add(draw(1, 0.2), '<')
        .from('.symbol', { ...pop, stagger: 0.07 }, '-=0.5');
      gsap.to('.drift', { y: -9, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.5, delay: 3, scrollTrigger: { trigger: '.lab-art', toggleActions: 'play pause resume pause' } });
    });
    return () => mm.revert();
  }, [root]);
}
