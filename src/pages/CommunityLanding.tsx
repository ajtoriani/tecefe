import { useRef, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { Button } from '../components/Button';
import { CommunityInvite } from '../components/CommunityInvite';
import { Img } from '../components/Img';
import { useProgramaiScene } from '../animations/useProgramaiScene';
import { Page } from './shared';
import '../styles/programai.css';

export type Decor = { k: 'text' | 'bubble' | 'wave' | 'stroke' | 'shape' | 'dots'; v?: string; cursor?: boolean };
export type Landing = {
  slug: string; name: string; theme: 'blue' | 'green' | 'pink'; labelIcon: ReactNode; seo: string;
  title: { t: string; a?: string }[]; lead: string;
  mascot: { src: string; alt: string }; decor: Decor[];
  universe: { title: string; text: string; pillars: { img?: string; icon?: ReactNode; tone?: 'lilac' | 'yellow'; title: string; text: string }[] };
  live: { text: string; art: { src: string; alt: string }; items: string[]; checkImg?: string };
  start: { title: string; text: string };
  areas: { title: string; text: string; list: { icon: ReactNode; label: string }[] };
};

const Wave = () => <path d="M6 20v0M18 12v16M30 4v32M42 10v20M54 16v8M66 6v28M78 12v16M90 18v4M102 8v24M114 16v8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />;

const strokes: Record<string, string> = { pencil: 'M6 30C26 6 44 6 58 24S92 36 114 10', brush: 'M6 22C30 40 52 2 78 20S104 30 114 14' };
const Shape = ({ d }: { d: Decor }) => d.k === 'stroke'
  ? <path d={strokes[d.v ?? 'pencil']} fill="none" stroke="currentColor" strokeWidth={d.v === 'brush' ? 9 : 4} strokeLinecap="round" />
  : d.k === 'dots'
    ? <g fill="currentColor"><circle cx="8" cy="26" r="5" /><circle cx="22" cy="12" r="3.5" /><circle cx="32" cy="28" r="2.5" /></g>
    : d.v === 'triangle' ? <path d="M20 5 35 33H5Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      : d.v === 'square' ? <rect x="8" y="8" width="24" height="24" rx="4" transform="rotate(18 20 20)" fill="none" stroke="currentColor" strokeWidth="4" />
        : <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="4" />;

/** Página individual de uma Comunidade IDE: mesma estrutura, cor e conteúdo definidos por configuração. */
export function CommunityLanding({ cfg }: { cfg: Landing }) {
  const ref = useRef<HTMLDivElement>(null);
  useProgramaiScene(ref);
  return (
    <Page title={cfg.name} description={cfg.seo}>
      <div className={`prog theme-${cfg.theme}`} ref={ref}>
        <section className="p-hero">
          <i className="p-blob" aria-hidden="true" />
          <div className="p-copy">
            <p className="p-label">{cfg.labelIcon} {cfg.name}</p>
            <h1>
              {cfg.title.map((l, i) => (
                <span key={i} className="line"><span>{l.t}{l.a && <em>{l.a}{i === cfg.title.length - 1 && <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg>}</em>}</span></span>
              ))}
            </h1>
            <p className="p-lead">{cfg.lead}</p>
            <a className="btn btn--primary" href="#universo">Conhecer a comunidade</a>
          </div>
          <div className="p-stage">
            {cfg.decor.map((d, i) => d.k === 'text'
              ? <span key={i} className={`code c${i}`} data-code={d.v} aria-hidden="true">{d.cursor && <b className="cursor" />}</span>
              : d.k === 'bubble'
                ? <span key={i} className={`code c${i} deco-bubble`} aria-hidden="true"><i /><i /><i /></span>
                : d.k === 'wave'
                  ? <svg key={i} className={`code c${i} deco-wave`} viewBox="0 0 120 40" aria-hidden="true"><Wave /></svg>
                  : <svg key={i} className={`code c${i} deco-svg`} viewBox={d.k === 'stroke' ? '0 0 120 40' : '0 0 40 40'} aria-hidden="true"><Shape d={d} /></svg>)}
            <Img className="p-mascot" src={cfg.mascot.src} alt={cfg.mascot.alt} loading="eager" fetchPriority="high" />
          </div>
        </section>

        <section id="universo" className="p-universe">
          <h2 className="p-title">{cfg.universe.title}</h2>
          <p className="p-sub">{cfg.universe.text}</p>
          <div className="pillars">
            {cfg.universe.pillars.map(p => (
              <article key={p.title} className="pillar">
                {p.img ? <Img src={p.img} alt="" /> : <span className={`tile${p.tone ? ` t-${p.tone}` : ''}`} aria-hidden="true">{p.icon}</span>}
                <h3>{p.title}</h3><p>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="p-live">
          <div className="live-panel">
            <Img className="live-art" src={cfg.live.art.src} alt={cfg.live.art.alt} />
            <div className="live-text">
              <h2 className="p-title">O que queremos viver por aqui</h2>
              <p>{cfg.live.text}</p>
              <ul>{cfg.live.items.map(t => <li key={t}>{cfg.live.checkImg ? <Img src={cfg.live.checkImg} alt="" /> : <span className="tick" aria-hidden="true"><Check size={18} strokeWidth={3} /></span>}{t}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="p-start">
          <h2 className="p-title">{cfg.start.title}<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg></h2>
          <p>{cfg.start.text}</p>
        </section>

        <section className="p-areas">
          <h2 className="p-title">{cfg.areas.title}</h2>
          <p className="p-sub">{cfg.areas.text}</p>
          <ul className="tags">{cfg.areas.list.map(a => <li key={a.label}>{a.icon}{a.label}</li>)}</ul>
        </section>

        <CommunityInvite community={cfg.slug} />
      </div>
    </Page>
  );
}
