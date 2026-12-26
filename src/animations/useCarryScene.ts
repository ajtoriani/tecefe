import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Do centro para as extremidades: a mão aparece e cada objeto se espalha a partir dela. */
export function useCarryScene(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = (s: string) => gsap.utils.toArray<HTMLElement>(s, root.current!).filter(el => el.offsetParent);
      const hand = root.current!.querySelector<HTMLElement>('.hand')!, hr = hand.getBoundingClientRect();
      const hx = hr.left + hr.width / 2, hy = hr.top + hr.height / 2;
      const dx = (_: number, el: Element) => hx - (el.getBoundingClientRect().left + el.getBoundingClientRect().width / 2);
      const dy = (_: number, el: Element) => hy - (el.getBoundingClientRect().top + el.getBoundingClientRect().height / 2);
      const spin = (i: number) => (i % 2 ? 1 : -1) * (10 + i * 4);
      const spread = (tl: gsap.core.Timeline, sel: string, at: number, ease = 'power3.out', dur = 0.95) => {
        const els = q(sel); if (!els.length) return;
        tl.from(els, { x: dx, duration: dur, ease, stagger: 0.05 }, at).from(els, { y: dy, scale: 0.2, opacity: 0, rotation: spin, duration: dur, ease: 'power2.inOut', stagger: 0.05 }, at);
      };
      gsap.set('.carry-copy h2,.carry-sub', { opacity: 0, y: 22 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current!, start: 'top 82%', once: true } });
      tl.from(hand, { scale: 0.5, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' })
        .to('.carry-copy h2,.carry-sub', { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08 }, 0.15);
      spread(tl, '.obj.cima', 0.2); spread(tl, '.obj.lado', 0.3); spread(tl, '.obj.base', 0.5);
      spread(tl, '.obj.fita', 0.6, 'power2.out', 0.8); spread(tl, '.obj.folha', 0.7); spread(tl, '.obj.brilho', 0.8, 'back.out(1.6)', 0.7);
      gsap.to('.obj.float img', { y: -7, rotation: 1.2, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.5, from: 'random' }, delay: 3.2, scrollTrigger: { trigger: root.current!, toggleActions: 'play pause resume pause' } });
    });
    return () => mm.revert();
  }, [root]);
}
