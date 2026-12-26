import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Cada seção tem a sua própria entrada; tudo é revertido ao sair da página. */
export function useSobreScene(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 901px)' }, ctx => {
      if (!ctx.conditions?.motion) return;
      const wide = ctx.conditions.wide, at = (t: string, start = 'top 94%') => ({ trigger: t, start, once: true });
      const draw = (sel: string, trigger?: string, delay = 0.5) => gsap.utils.toArray<SVGPathElement>(sel).forEach(p => {
        const len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, { strokeDashoffset: 0, duration: 0.6, delay, ease: 'power2.inOut', scrollTrigger: trigger ? at(trigger, 'top 94%') : undefined });
      });
      // Hero: título por linhas, globo aparece, avião percorre a rota e passa a flutuar.
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.s-hero h1 .line>span', { yPercent: 110, duration: 0.9, stagger: 0.11 })
        .from('.g-base', { scale: 0.88, opacity: 0, y: 40, duration: 1.3, transformOrigin: '50% 60%' }, 0)
        .from('.g-plane', { x: -150, y: 110, rotation: -18, opacity: 0, duration: 1.5, ease: 'power2.out' }, 0.8)
        .add(() => {
          gsap.to('.g-plane', { y: -10, x: 6, rotation: 3, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          gsap.to('.g-base', { rotation: 1.5, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 50%' });
        }, '>-0.3');
      draw('.s-hero h1 em path', undefined, 1.2);
      // História: título e parágrafos entram em sequência suave.
      gsap.from('.s-story h2', { y: 28, opacity: 0, duration: 0.55, scrollTrigger: at('.s-story', 'top 94%') });
      draw('.s-story h2 path', '.s-story', 0.5);
      gsap.from('.s-story p', { y: 22, opacity: 0, duration: 0.6, stagger: 0.09, ease: 'power2.out', scrollTrigger: at('.s-story', 'top 90%') });
      // Idealizadora: bloco, foto, texto e botões.
      gsap.timeline({ scrollTrigger: at('.founder', 'top 92%'), defaults: { ease: 'power3.out' } })
        .from('.founder', { y: 50, opacity: 0, duration: 0.6 })
        .from('.photo i', { scale: 0.6, rotation: -12, opacity: 0, duration: 0.7, transformOrigin: '50% 60%' }, 0.09)
        .from('.photo img', { y: 50, opacity: 0, duration: 0.6 }, 0.35)
        .from('.f-text>*:not(.round-links):not(.f-laptop)', { y: 20, opacity: 0, duration: 0.5, stagger: 0.07 }, 0.18)
        .from('.round-link', { scale: 0.4, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(2.4)' }, 1)
        .from('.f-laptop', { y: 24, rotation: -8, opacity: 0, duration: 0.6 }, 0.27)
        .add(() => { gsap.to('.f-laptop', { y: -7, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 }); }, '>');
      // Cartões de valores: entrada escalonada; ilustrações flutuam depois, uma de cada vez.
      gsap.from('.vcard', { y: 36, opacity: 0, scale: 0.97, duration: 0.6, stagger: 0.09, ease: 'power3.out', scrollTrigger: at('.s-values', 'top 94%') });
      gsap.utils.toArray<HTMLElement>('.v-art').forEach((a, i) => gsap.to(a, { y: -8, rotation: i ? -1.5 : 1.5, duration: 3 + i, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5 + i * 0.8, scrollTrigger: { trigger: '.s-values', toggleActions: 'play pause resume pause' } }));
      // Redes: texto, botões e celular.
      gsap.timeline({ scrollTrigger: at('.s-social', 'top 92%'), defaults: { ease: 'power3.out' } })
        .from('.s-social h2', { y: 30, opacity: 0, duration: 0.55 })
        .from('.sc-text p', { y: 20, opacity: 0, duration: 0.5 }, 0.25)
        .from('.chip-links .btn', { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.45)
        .from('.phone img', { y: 70, rotation: 4, opacity: 0, duration: 0.8 }, 0.2)
        .add(() => { gsap.to('.phone img', { y: -9, rotation: -1, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }); }, '>-0.2');
      draw('.s-social h2 path', '.s-social', 0.7);
      if (wide) gsap.utils.toArray<HTMLElement>('.sobre .blob').forEach((b, i) => gsap.to(b, { yPercent: i % 2 ? 10 : -12, ease: 'none', scrollTrigger: { trigger: b.parentElement, scrub: true } }));
    });
    return () => mm.revert();
  }, [root]);
}
