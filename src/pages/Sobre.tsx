import { Img } from '../components/Img';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { founderLinks, orgChannels } from '../config';
import { SocialIcon } from '../components/SocialIcon';
import { useSobreScene } from '../animations/useSobreScene';
import { Page } from './shared';
import '../styles/sobre.css';

const img = (n: string, cls = '', alt = '') => <Img className={cls} src={`/images/sobre/${n}.webp`} alt={alt} aria-hidden={alt ? undefined : true} loading={cls.startsWith('g-') ? 'eager' : 'lazy'} fetchPriority={cls === 'g-base' ? 'high' : undefined} />;
const External = ({ url, label, name, id, text }: { url: string; label: string; name: string; id: string; text?: string }) => (
  <a className={text ? 'btn btn--dark' : 'round-link'} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} ${name} (abre em nova aba)`} title={`${label} ${name}`}>
    <SocialIcon id={id} />{text && <span>{text}</span>}{text && <ArrowUpRight size={18} aria-hidden />}
  </a>
);

export function Sobre() {
  const ref = useRef<HTMLDivElement>(null);
  useSobreScene(ref);
  return (
    <Page title="Sobre nós" description="A história, a visão e a idealizadora da Tecnologia & Fé, um movimento cristão em que diferentes dons se encontram para servir ao Reino.">
      <div className="sobre" ref={ref}>
        <section className="s-hero">
          <i className="blob b-lilac" aria-hidden="true" /><i className="blob b-yellow" aria-hidden="true" />
          <h1>
            <span className="line"><span>Toda caminhada</span></span><span className="line"><span>começa quando</span></span><span className="line"><span>alguém decide dar</span></span>
            <span className="line"><span>o <em>primeiro passo.<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg></em></span></span>
          </h1>
          <div className="globe" role="img" aria-label="Globo com marcadores de localização, uma rota pontilhada e um avião de papel">
            {img('globo', 'g-base')}{img('aviao', 'g-plane')}
          </div>
        </section>

        <section className="s-story">
          <h2>Nossa história<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg></h2>
          <p>A Tecnologia &amp; Fé nasceu do desejo de ver a tecnologia e os diferentes talentos a serviço do Reino de Deus.</p>
          <p>A ideia começou a ganhar forma a partir de experiências com comunidades de tecnologia, projetos criativos e conversas sobre como nossos conhecimentos poderiam ser usados para servir a igrejas, missões, ministérios e outras iniciativas cristãs.</p>
          <p>Aos poucos, o que era um sonho individual começou a se transformar em um movimento que busca aproximar pessoas, fortalecer relacionamentos e criar oportunidades para que diferentes dons encontrem um propósito em comum.</p>
          <p>Estamos no começo dessa caminhada, e acreditamos que ela será construída por muitas pessoas.</p>
        </section>

        <section className="s-founder">
          <div className="founder">
            <div className="photo"><i aria-hidden="true" /><Img src="/images/sobre/ana-julia.webp" width="844" height="965" alt="Ana Júlia Toriani Pessoa, idealizadora da Tecnologia & Fé, sorrindo"  decoding="async" loading="lazy" /></div>
            <div className="f-text">
              {img('notebook', 'f-laptop')}
              <h2>Idealizadora</h2>
              <p className="f-name">Ana Júlia Toriani Pessoa (AJ)<svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 8C30 2 90 2 117 7" /></svg></p>
              <p>Sou desenvolvedora, designer e apaixonada por tecnologia, criatividade e pelo Reino de Deus.</p>
              <p>Minha jornada envolve fé, música, teatro, comunicação e projetos que conectam pessoas e ideias.</p>
              <p>A Tecnologia &amp; Fé nasceu do desejo de usar os dons que Deus me deu para servir à igreja, missionários, ministérios e outras iniciativas que fazem a diferença no mundo.</p>
              <p>Quero construir esse movimento junto com pessoas que também acreditam que aquilo que aprendemos e desenvolvemos pode ser colocado a serviço do Reino.</p>
              <div className="round-links">{founderLinks.map(l => <External key={l.id} {...l} name="de Ana Júlia" />)}</div>
            </div>
          </div>
        </section>

        <section className="s-values">
          <article className="vcard blue"><div><h2>Visão e propósito</h2><p>Que pessoas percebam que suas profissões, habilidades e talentos também podem ser formas de servir a Cristo. E que a própria tecnologia seja vivida como um dom de Deus acima das nossas expectativas.</p></div>{img('alvo', 'v-art')}</article>
          <article className="vcard lilac"><div><h2>Fé e serviço</h2><p>Cada um exerça o dom que recebeu para servir aos outros.</p><p className="ref">Referência: 1 Pedro 4:10</p></div>{img('biblia', 'v-art')}</article>
        </section>

        <section className="s-social">
          <i className="blob b-soft" aria-hidden="true" />
          <div className="sc-text">
            <h2>Acompanhe a Tecnologia &amp; Fé<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg></h2>
            <p>Siga nossas redes sociais e fique por dentro das novidades, ideias, projetos e dos próximos passos dessa caminhada.</p>
            <div className="chip-links">{orgChannels.map(l => <External key={l.id} {...l} name="da Tecnologia & Fé" text={l.label} />)}</div>
          </div>
          <div className="phone">{img('celular', '', 'Celular com a marca da Tecnologia & Fé e ícones de curtida, notificação e mensagem')}</div>
        </section>
      </div>
    </Page>
  );
}
