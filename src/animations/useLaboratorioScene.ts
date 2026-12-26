import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Hero (entrada, foguete, parallax) e jornada (linha pontilhada, cartões, tachinhas). */
export function useLaboratorioScene(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const removers: (() => void)[] = [];
    const el = root.current!, q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    // Caminho pontilhado: calculado a partir da posição real dos cartões (também sem animação).
    const layout = () => {
      const wrap = q('.j-wrap').getBoundingClientRect(), cards = [...el.querySelectorAll<HTMLElement>('.j-card')].map(c => c.getBoundingClientRect());
      const mobile = matchMedia('(max-width: 900px)').matches; let d = '';
      if (mobile) { const x = 20, y0 = cards[0].top - wrap.top + 30, y1 = cards[4].top - wrap.top + 30; d = `M${x} ${y0}V${y1}`; }
      else cards.slice(0, -1).forEach((a, i) => {
        const b = cards[i + 1], left = i % 2 === 0, sx = (left ? a.right + 16 : a.left - 16) - wrap.left, sy = a.top - wrap.top + a.height * 0.84, ex = (left ? b.left - 16 : b.right + 16) - wrap.left, ey = b.top - wrap.top + b.height * 0.16, k = (ex - sx) * 0.7;
        d += `M${sx} ${sy}C${sx + k} ${sy} ${ex - k} ${ey} ${ex} ${ey}`;
      });
      q('.j-dots').setAttribute('d', d); q('.j-mask').setAttribute('d', d);
    };
    layout(); const ro = new ResizeObserver(layout); ro.observe(q('.j-wrap')); document.fonts?.ready.then(layout);

    const mm = gsap.matchMedia(el);
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 901px)' }, ctx => {
      if (!ctx.conditions?.motion) return;
      const wide = ctx.conditions.wide;
      // Hero
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.lhero h1 .line>span', { yPercent: 110, duration: 0.9, stagger: 0.12 })
        .from('.lhero-text', { y: 22, opacity: 0, duration: 0.7 }, 0.1)
        .from('.lhero .btn', { y: 22, opacity: 0, duration: 0.6 }, 0.25)
        .from('.lhero-art', { y: 90, opacity: 0, duration: 1.2 }, 0)
        .add(() => {
          gsap.to('.l-foguete', { y: -9, x: 4, rotation: 2.2, transformOrigin: '30% 85%', duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          gsap.to('.l-raios', { scale: 1.03, transformOrigin: '50% 80%', duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }, '>-0.2');
      if (wide) {
        gsap.to('.l-raios', { yPercent: -5, ease: 'none', scrollTrigger: { trigger: '.lhero', scrub: true, start: 'top top', end: 'bottom top' } });
        const mx = gsap.quickTo('.l-raios', 'x', { duration: 0.8, ease: 'power3' }), my = gsap.quickTo('.l-raios', 'y', { duration: 0.8, ease: 'power3' });
        const move = (e: PointerEvent) => { mx((e.clientX / innerWidth - 0.5) * 14); my((e.clientY / innerHeight - 0.5) * 10); };
        const area = q<HTMLElement>('.lhero'); area.addEventListener('pointermove', move); removers.push(() => area.removeEventListener('pointermove', move));
      }
      // Jornada
      gsap.from('.j-title', { y: 26, opacity: 0, duration: 0.55, scrollTrigger: { trigger: '.j-title', start: 'top 96%', once: true } });
      const u = q<SVGPathElement>('.j-title path'), len = u.getTotalLength(); gsap.set(u, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(u, { strokeDashoffset: 0, duration: 0.6, delay: 0.18, ease: 'power2.inOut', scrollTrigger: { trigger: '.j-title', start: 'top 96%', once: true } });
      gsap.fromTo('.j-mask', { strokeDashoffset: 1, strokeDasharray: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.j-list', start: 'top 70%', end: 'bottom 70%', scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>('.j-card').forEach((c, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 94%', once: true } });
        tl.from(c, { y: 36, opacity: 0, rotation: i % 2 ? 2 : -2, duration: 0.55, ease: 'power3.out' })
          .from(c.querySelector('.pin'), { scale: 0, transformOrigin: '50% 90%', rotation: -25, duration: 0.5, ease: 'back.out(3)' }, 0.3)
          .from(c.querySelector('.j-num'), { scale: 0.4, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, 0.25)
          .from(c.querySelector('.j-icon'), { y: 18, scale: 0.8, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.45)
          .add(() => { if (i % 2 === 0) gsap.to(c.querySelector('.j-icon'), { y: -5, duration: 2.6 + i * 0.3, ease: 'sine.inOut', yoyo: true, repeat: -1 }); });
      });
      // Seção final
      const fin = gsap.timeline({ scrollTrigger: { trigger: '.ldesafio', start: 'top 92%', once: true }, defaults: { ease: 'power3.out' } });
      fin.from('.ldesafio h2 .line>span', { yPercent: 110, duration: 0.6, stagger: 0.08 })
        .from('.ldesafio-text', { y: 20, opacity: 0, duration: 0.55 }, 0.18)
        .from('.ldesafio .btn', { y: 22, opacity: 0, duration: 0.5 }, 0.27)
        .from('.ldesafio-note', { opacity: 0, duration: 0.55 }, 0.36)
        .from('.ldesafio-art', { y: 60, scale: 0.88, opacity: 0, duration: 0.8 }, 0.09)
        .add(() => { gsap.to('.ldesafio-art img', { y: -8, rotation: 0.8, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }); }, '>-0.2');
      const eu = q<SVGPathElement>('.ldesafio h2 path'), elen = eu.getTotalLength(); gsap.set(eu, { strokeDasharray: elen, strokeDashoffset: elen });
      gsap.to(eu, { strokeDashoffset: 0, duration: 0.6, delay: 0.41, ease: 'power2.inOut', scrollTrigger: { trigger: '.ldesafio', start: 'top 92%', once: true } });
      gsap.from('.j-note', { y: 20, opacity: 0, duration: 0.5, scrollTrigger: { trigger: '.j-note', start: 'top 98%', once: true } });
    });
    return () => { ro.disconnect(); mm.revert(); removers.splice(0).forEach(f => f()); };
  }, [root]);
}
