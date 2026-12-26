import { Img } from '../components/Img';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import '@fontsource/manrope/latin-800.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-700.css';

export const Hero = () => (
  <section className="hero">
    <h1>
      <span className="line"><span>Não precisamos </span></span>
      <span className="line accent"><span>caminhar sozinhos.</span></span>
    </h1>
    <div className="stage">
      <div className="glow" aria-hidden="true" />
      <div className="hand human"><Img loading="eager" src="/images/hero/human.webp" srcSet="/images/hero/human-720.webp 720w, /images/hero/human.webp 1400w" sizes="(max-width: 640px) 82vw, 54vw" alt="Mão humana se aproximando pela esquerda"  decoding="async" fetchPriority="high" width="1400" height="491" /></div>
      <div className="hand robot"><Img loading="eager" src="/images/hero/robot.webp" srcSet="/images/hero/robot-720.webp 720w, /images/hero/robot.webp 1400w" sizes="(max-width: 640px) 88vw, 58vw" alt="Mão robótica se aproximando pela direita"  decoding="async" width="1400" height="729" /></div>
    </div>
    <div className="hero-copy">
      <p>Conhecimento, talentos e criatividade a serviço do Reino.</p>
      <div className="hero-actions">
        <a href="#comunidades" className="btn btn--primary">Encontrar minha comunidade <ArrowRight size={20} aria-hidden /></a>
        <Button to="/ecossistema" variant="secondary" arrow>Entender o movimento</Button>
      </div>
    </div>
  </section>
);
