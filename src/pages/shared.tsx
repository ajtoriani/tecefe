import { Img } from '../components/Img';
import { setSeo } from '../seo';
import { Button } from '../components/Button';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function Page({ title, description, noindex, children }: { title: string; description?: string; noindex?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    setSeo({ title: `${title} | Tecnologia & Fé`, description, noindex });
    const mm = gsap.matchMedia(ref.current!);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.rv').forEach(el => gsap.from(el, { y: 32, opacity: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 98%', once: true } }));
    });
    return () => mm.revert();
  }, [title, description, noindex]);
  return <div ref={ref} className="page">{children}</div>;
}
export const Cta = ({ title, to, label }: { title: string; to: string; label: string }) => (
  <section className="band rv"><h2>{title}</h2><Button to={to} arrow>{label}</Button></section>
);
export const art = (n: string, folder = 'community') => <Img src={`/images/${folder}/${n}.webp`} alt=""  decoding="async" loading="lazy" />;
