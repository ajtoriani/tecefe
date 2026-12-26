import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Os mascotes são desenhos achatados: movem-se inteiros; só os brilhos soltos têm camada própria. */
export function useCommunitiesScene(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add({ wide: '(min-width: 641px) and (prefers-reduced-motion: no-preference)', small: '(max-width: 640px) and (prefers-reduced-motion: no-preference)' }, ctx => {
      const k = ctx.conditions!.small ? 0.5 : 1;
      const [blue, green, pink] = ['.buddy.programai', '.buddy.comunicai', '.buddy.ilustrai'];
      gsap.set('.buddy', { transformOrigin: '50% 100%' });
      gsap.from('.buddy', { y: 60, opacity: 0, stagger: 0.08, duration: 0.55, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.scene', start: 'top 94%', once: true } });

      const pulse = (who: string) => gsap.timeline()
        .to(`${who} .rays`, { scale: 1 + 0.07 * k, duration: 0.18, repeat: 3, yoyo: true, ease: 'sine.inOut' });
      const pop = (el: string) => gsap.to(el, { scale: 1 + 0.22 * k, rotate: 6 * k, duration: 0.3, repeat: 1, yoyo: true, ease: 'back.out(2)' });

      const story = gsap.timeline({ repeat: -1, repeatDelay: 1.2, defaults: { ease: 'sine.inOut' }, scrollTrigger: { trigger: '.scene', toggleActions: 'play pause resume pause' } });
      story
        // 1. Programai apresenta a ideia
        .to(blue, { y: -18 * k, rotate: 5 * k, duration: 0.45 }, 1)
        .add(pulse(blue), '<').add(pop('.code'), '<')
        // 2. Comunicai se vira e compartilha
        .to(green, { rotate: -6 * k, scale: 1 + 0.03 * k, duration: 0.45 }, '+=0.2')
        .add(pulse(green), '<').add(pop('.chat'), '<0.2')
        .to(green, { rotate: 5 * k, duration: 0.5 })
        // 3. Ilustrai desenha a contribuição
        .to(pink, { rotate: -5 * k, duration: 0.4 })
        .to(pink, { x: 7 * k, y: -5 * k, duration: 0.14, repeat: 5, yoyo: true }, '>')
        .add(pulse(pink), '<').add(pop('.art'), '<')
        // 4. Os três comemoram o resultado
        .add(pop('.idea'))
        .to('.star', { rotate: 90, scale: 1 + 0.3 * k, duration: 0.4, repeat: 1, yoyo: true }, '<')
        .to('.buddy', { y: -22 * k, duration: 0.25, repeat: 1, yoyo: true, stagger: 0.04 }, '<')
        .to('.buddy', { x: 0, y: 0, rotate: 0, scale: 1, duration: 0.6 });
      gsap.to('.buddy img', { scaleY: 1.015, transformOrigin: '50% 100%', duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: { each: 0.25 }, scrollTrigger: { trigger: '.scene', toggleActions: 'play pause resume pause' } });
    });
    return () => mm.revert();
  }, [root]);
}
