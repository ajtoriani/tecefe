import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Cada cartão anima uma única vez, quando entra na tela. Sem movimento reduzido apenas. */
export function useLifeScene(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const on = (card: string) => gsap.timeline({ defaults: { duration: 0.55, ease: 'power3.out' }, scrollTrigger: { trigger: `.moment.${card}`, start: 'top 92%', once: true } })
        .from(`.moment.${card}`, { y: 36, opacity: 0, duration: 0.6 });
      on('encontros').from('.encontros .base', { x: -40, opacity: 0 }, 0.2).from('.encontros .extra', { scale: 0.85, opacity: 0, transformOrigin: '75% 20%' }, '-=0.3');
      on('conversas')
        .from('.conversas .base', { scale: 0.7, opacity: 0, transformOrigin: '35% 80%', ease: 'back.out(1.6)' }, 0.2)
        .from('.conversas .extra', { scale: 0.6, opacity: 0, transformOrigin: '75% 90%', ease: 'back.out(1.8)' }, '-=0.4')
        .from('.dot', { opacity: 0, duration: 0.2, stagger: 0.08 }, '-=0.5')
        .to('.dot', { scale: 1.18, duration: 0.2, stagger: 0.12, yoyo: true, repeat: 1, ease: 'sine.inOut' });
      // As três figuras são um único desenho: aproximam-se como um grupo.
      on('amizades').from('.amizades .base', { scale: 0.86, transformOrigin: '50% 100%', duration: 0.7 }, 0.2).from('.amizades .extra', { y: 24, scale: 0.7, opacity: 0, ease: 'back.out(2)' }, '-=0.4');
      on('oracao').from('.oracao .base', { y: 24, opacity: 0 }, 0.2).from('.oracao .extra', { opacity: 0, y: 10 }, '-=0.2')
        .fromTo('.oracao .pic', { '--glow': 0 }, { '--glow': 1, duration: 0.9, ease: 'sine.inOut' }, '<');
      on('aprendizado').from('.aprendizado .base', { y: 24, opacity: 0 }, 0.2)
        .fromTo('.aprendizado .pic', { '--glow': 0 }, { '--glow': 1, duration: 0.8, ease: 'sine.inOut' }, '+=0.1')
        .from('.aprendizado .extra', { opacity: 0, duration: 0.6 }, '<0.3');
    });
    return () => mm.revert();
  }, [root]);
}
