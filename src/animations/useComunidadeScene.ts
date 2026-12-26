import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Hero vivo, entradas escalonadas e detalhes discretos. Tudo é desfeito na saída da página. */
export function useComunidadeScene(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 901px)' }, ctx => {
      if (!ctx.conditions?.motion) return;
      const draw = (sel: string, trigger?: string) => {
        gsap.utils.toArray<SVGPathElement>(sel).forEach(p => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut', delay: trigger ? 0.5 : 1.1, scrollTrigger: trigger ? { trigger, start: 'top 90%', once: true } : undefined });
        });
      };
      // Hero: título por linhas, parágrafo, grupo revelado da esquerda para a direita.
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.chero h1 .line>span', { yPercent: 110, duration: 0.9, stagger: 0.12 })
        .from('.chero-text', { y: 18, opacity: 0, duration: 0.6 }, 0.1)
        .fromTo('.chero-art img', { clipPath: 'inset(0 100% 0 0)', x: -50, scale: 1.05 }, { clipPath: 'inset(0 0% 0 0)', x: 0, scale: 1, duration: 1.7, ease: 'power3.inOut' }, 0)
        .add(() => { gsap.to('.chero-art img', { y: -7, rotation: 0.6, transformOrigin: '50% 100%', duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }); }, '>');
      draw('.chero em path');
      // Títulos e cartões, cada grupo com seu ritmo.
      gsap.utils.toArray<HTMLElement>('.m-title').forEach(t => gsap.from(t, { y: 26, opacity: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: t, start: 'top 96%', once: true } }));
      ScrollTrigger.batch('.m-card', { start: 'top 96%', once: true, onEnter: els => gsap.from(els, { y: 32, opacity: 0, scale: 0.97, duration: 0.55, ease: 'power3.out', stagger: 0.08, overwrite: true }) });
      gsap.set('.m-card', { opacity: 1 });
      // CTA: as quatro formas da identidade se aproximam; o texto acompanha.
      const petals = gsap.utils.toArray<SVGPathElement>('.ccta-mark path');
      gsap.timeline({ scrollTrigger: { trigger: '.ccta', start: 'top 90%', once: true }, defaults: { ease: 'power3.out' } })
        .from('.ccta .eyebrow', { y: 14, opacity: 0, duration: 0.5 })
        .from('.ccta h2', { y: 30, opacity: 0, duration: 0.55 }, 0.1)
        .from(petals, { x: i => (i % 2 ? 1 : -1) * 70, y: i => (i < 2 ? -1 : 1) * 70, rotation: i => (i % 2 ? 25 : -25), opacity: 0, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.07 }, 0.09)
        .from('.ccta-text,.ccta .btn', { y: 18, opacity: 0, duration: 0.5, stagger: 0.08 }, 0.23);
      draw('.ccta h2 path', '.ccta');
      if (ctx.conditions.wide) {
        gsap.utils.toArray<HTMLElement>('.cpage .box img').forEach(img => gsap.to(img, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: img, scrub: true } }));
        gsap.to('.ccta-mark', { yPercent: -8, rotation: 6, ease: 'none', scrollTrigger: { trigger: '.ccta', scrub: true } });
      }
    });
    return () => mm.revert();
  }, [root]);
}
