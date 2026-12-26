import { Img } from '../components/Img';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CodeXml, Image as Picture, Lightbulb, MessageCircleMore, Sparkle, Star } from 'lucide-react';
import { communities } from '../config';
import { useCommunitiesScene } from '../animations/useCommunitiesScene';
import '../styles/communities.css';

export function Communities() {
  const ref = useRef<HTMLElement>(null);
  useCommunitiesScene(ref);
  return (
    <section id="comunidades" className="team" ref={ref}>
      <h2>Dons diferentes.<br />Uma caminhada em <span>comum.</span></h2>
      <p className="team-sub">Quando cada pessoa compartilha o que sabe, ideias ganham vida em comunidade.</p>
      <div className="scene">
        <div className="blobs" aria-hidden="true"><i /><i /><i /><i /></div>
        <svg className="orbit" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path d="M90 90C-60 190 200 270 500 240S1070 130 920 80" /></svg>
        <div className="prop code" aria-hidden="true"><CodeXml /></div>
        <div className="prop chat" aria-hidden="true"><MessageCircleMore /></div>
        <div className="prop idea" aria-hidden="true"><Lightbulb /></div>
        <div className="prop art" aria-hidden="true"><Picture /></div>
        <Star className="star s1" aria-hidden /><Sparkle className="star s2" aria-hidden />
        {communities.map(c => (
          <div key={c.slug} className={`buddy ${c.slug}`}>
            <Img src={`/images/mascots/${c.slug}-corpo.webp`} alt={c.alt}  decoding="async" loading="lazy" />
            <Img className="rays" src={`/images/mascots/${c.slug}-brilhos.webp`} alt=""  decoding="async" loading="lazy" />
          </div>
        ))}
        <div className="table" aria-hidden="true"><div className="books"><i /><i /><i /></div></div>
      </div>
      <nav className="team-links" aria-label="Conhecer cada comunidade">
        {communities.map(c => <Link key={c.slug} to={`/comunidades/${c.slug}`} className={c.slug}>{c.name}<ArrowUpRight size={18} aria-hidden /></Link>)}
      </nav>
    </section>
  );
}
