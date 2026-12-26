import { Img } from '../components/Img';
import { useRef } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { communities } from '../config';
import { CommunityCard } from '../components/ui';
import { useComunidadeScene } from '../animations/useComunidadeScene';
import { Page, Cta, art } from './shared';
import { ProgramaiPage, ComunicaiPage, IlustraiPage } from './communityPages';
import '../styles/comunidade.css';

const petals = ['M4 25A21 21 0 0 1 25 4H46V46H4Z', 'M54 4H75A21 21 0 0 1 96 25V46H54Z', 'M4 54H46V96H25A21 21 0 0 1 4 75Z', 'M54 54H96V75A21 21 0 0 1 75 96H54Z'];
const colors = ['#B4C9F2', '#B5DCC4', '#F4C4D6', '#F9DF9F'];

export function Comunidade() {
  const ref = useRef<HTMLDivElement>(null);
  useComunidadeScene(ref);
  return (
    <Page title="Comunidade" description="Conheça as Comunidades IDE da Tecnologia & Fé: espaços em formação para comunhão, amizade e troca de conhecimentos entre cristãos de diferentes áreas.">
      <div className="cpage" ref={ref}>
        <section className="chero">
          <div className="chero-copy">
            <h1><span className="line"><span>Dons diferentes,</span></span><span className="line"><span>um lugar de <em>encontro.<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg></em></span></span></h1>
            <p className="chero-text">As Comunidades IDE são o coração da Tecnologia &amp; Fé: espaços em formação para comunhão, amizade, troca de conhecimentos e colaboração, organizados por áreas de interesse.</p>
          </div>
          <div className="chero-art"><Img loading="eager" src="/images/comunidade/grupo-talentos.webp" srcSet="/images/comunidade/grupo-talentos-720.webp 720w, /images/comunidade/grupo-talentos.webp 1277w" sizes="(max-width: 900px) 100vw, 55vw" width="1277" height="814" alt="Cinco amigos sorrindo juntos: uma pessoa com notebook, uma com microfone, uma com violão, uma com caderno e uma com paleta e pincel"  decoding="async" fetchPriority="high" /></div>
        </section>
        <section><h2 className="m-title">Como queremos caminhar</h2>
          <div className="grid">
            <article className="box blue w7 m-card"><h3>Como vão funcionar</h3><p>A ideia é ter conversas em grupo e encontros mensais para compartilhar experiências, dúvidas e aprendizados. Tudo isso ainda está sendo estruturado, com a ajuda de embaixadores.</p>{art('encontros')}</article>
            <article className="box lilac w5 m-card"><h3>Quem pode participar</h3><p>Cristãos de diferentes áreas e experiências. Não é preciso programar nem saber tudo: curiosidade também conta.</p>{art('oracao')}</article>
            <article className="box yellow w12 row m-card"><div><h3>Como os dons se conectam</h3><p>Uma ideia pode pedir código, comunicação e ilustração. Cada área contribui com o que sabe e aprende com as outras.</p></div>{art('aprendizado')}</article>
          </div>
        </section>
        <section><h2 className="m-title">Três comunidades-piloto</h2><div className="bento coms">{communities.map(c => <div key={c.slug} className="m-card"><CommunityCard c={c} /></div>)}</div></section>
        <section className="ccta">
          <svg className="ccta-wave" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path fill="#E9E5F8" d="M0 300V170C140 90 280 140 420 200S700 260 860 180C980 120 1090 150 1200 120V300Z" /><path fill="#FBEBC6" d="M900 300C960 220 1060 230 1200 150V300Z" /></svg>
          <svg className="ccta-mark" viewBox="0 0 100 100" aria-hidden="true">{petals.map((d, i) => <path key={d} d={d} fill={colors[i]} />)}</svg>
          <div className="ccta-copy">
            <p className="eyebrow">UM LUGAR PARA VOCÊ</p>
            <h2>Sua caminhada também pode começar <span>aqui.<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg></span></h2>
            <p className="ccta-text">Você não precisa chegar sabendo tudo. Venha compartilhar o que sabe, descobrir novas possibilidades e conhecer pessoas que caminham pela mesma fé.</p>
            <Button to="/participar?origem=comunidade" arrow>Quero fazer parte</Button>
          </div>
        </section>
      </div>
    </Page>
  );
}

const extra: Record<string, [string, string, string, string]> = {
  programai: ['Um dom que se escreve em código.', 'Para desenvolvedores, estudantes, profissionais e pessoas curiosas sobre tecnologia.', 'Dúvidas de desenvolvimento, caminhos de estudo, experiências de projetos e formas de usar a tecnologia para servir.', 'blue'],
  comunicai: ['Histórias também aproximam.', 'Para quem se interessa por comunicação, marketing, conteúdo e criatividade.', 'Ideias de conteúdo, estratégias, roteiros, identidade e maneiras de comunicar com verdade e clareza.', 'green'],
  ilustrai: ['O que se imagina pode ganhar forma.', 'Para ilustradores, designers, artistas e quem se expressa com imagens, na tela ou no papel.', 'Processos criativos, técnicas, referências, esboços e olhares sobre o trabalho uns dos outros.', 'pink'],
};
export function CommunityPage() {
  const slug = useParams().slug ?? '', c = communities.find(x => x.slug === slug);
  if (!c) return <Navigate to="/comunidade" replace />;
  if (slug === 'programai') return <ProgramaiPage />;
  if (slug === 'comunicai') return <ComunicaiPage />;
  if (slug === 'ilustrai') return <IlustraiPage />;
  const [line, who, share, color] = extra[slug];
  return (
    <Page key={slug} title={c.name} description={`${c.name}: comunidade em formação da Tecnologia & Fé para ${c.area.toLowerCase()}. ${c.text}`}>
      <section className={`phead tint ${color}`}><div><p className="kicker">{c.name}, comunidade em formação</p><h1>{line}</h1></div><Img className="mascot" src={`/images/mascots/${slug}.webp`} alt={c.alt}  decoding="async" loading="lazy" /></section>
      <section><div className="grid">
        <article className={`box ${color} w5 rv`}><h2>O que é</h2><p>Um espaço da Tecnologia &amp; Fé para a área de {c.area.toLowerCase()}. Queremos {c.text.charAt(0).toLowerCase() + c.text.slice(1)}</p></article>
        <article className="box white w7 rv"><h2>Para quem é</h2><p>{who}</p></article>
        <article className="box white w7 rv"><h2>Áreas e interesses</h2><ul className="chips">{c.topics.map(t => <li key={t} className={color}>{t}</li>)}</ul></article>
        <article className={`box ${color} w5 rv`}><h2>O que compartilhar e aprender</h2><p>{share}</p></article>
      </div></section>
      <Cta title="Quer ajudar a construir esse espaço?" to={`/participar?comunidade=${slug}`} label="Demonstrar interesse" />
    </Page>
  );
}
