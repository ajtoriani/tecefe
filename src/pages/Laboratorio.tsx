import { Img } from '../components/Img';
import { useRef, type ReactNode } from 'react';
import { Info } from 'lucide-react';
import { Button } from '../components/Button';
import { useLaboratorioScene } from '../animations/useLaboratorioScene';
import { Page } from './shared';
import '../styles/laboratorio.css';

const Pin = () => (
  <svg className="pin" viewBox="0 0 60 76" aria-hidden="true"><path d="M29 44 33 74 37 44Z" fill="#9AA0B5" /><ellipse cx="31" cy="30" rx="22" ry="17" fill="var(--pin-d)" /><circle cx="30" cy="24" r="21" fill="var(--pin)" /><ellipse cx="22" cy="15" rx="9" ry="6" transform="rotate(-30 22 15)" fill="#fff" opacity=".55" /></svg>
);
const g = (id: string, a: string, b: string) => <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>;
const icons: ReactNode[] = [
  <svg viewBox="0 0 120 110" aria-hidden="true"><defs>{g('i1', '#FFF4DD', '#F1DDB8')}{g('i1b', '#B79CF0', '#7C5BC8')}</defs><rect x="22" y="48" width="76" height="52" rx="10" fill="url(#i1)" /><path d="M14 52 60 22l46 30Z" fill="url(#i1b)" /><path d="M60 22V6M53 12h14" stroke="#7C5BC8" strokeWidth="6" strokeLinecap="round" /><path d="M50 100V74a10 10 0 0 1 20 0v26Z" fill="#7C5BC8" /><circle cx="36" cy="68" r="5" fill="#C9B6EA" /><circle cx="84" cy="68" r="5" fill="#C9B6EA" /></svg>,
  <svg viewBox="0 0 120 110" aria-hidden="true"><defs>{g('i2', '#C9B6EA', '#7C5BC8')}</defs><circle cx="54" cy="46" r="32" fill="#F4EEFF" stroke="url(#i2)" strokeWidth="12" /><path d="M78 70 104 98" stroke="#7C5BC8" strokeWidth="14" strokeLinecap="round" /><path d="M96 14l8-8M104 30l12-2M84 6l-2-8" stroke="#F5C94A" strokeWidth="5" strokeLinecap="round" /></svg>,
  <svg viewBox="0 0 120 110" aria-hidden="true"><defs>{g('i3', '#B79CF0', '#7C5BC8')}</defs><rect x="22" y="14" width="76" height="92" rx="12" fill="url(#i3)" transform="rotate(8 60 60)" /><g transform="rotate(8 60 60)"><rect x="32" y="26" width="56" height="72" rx="6" fill="#FBF6EA" /><rect x="46" y="8" width="28" height="14" rx="7" fill="#7C5BC8" /><path d="M40 44l6 6 10-12M40 66l6 6 10-12" stroke="#4FAE78" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M62 46h18M62 68h18M40 88h40" stroke="#C9B6EA" strokeWidth="5" strokeLinecap="round" /></g></svg>,
  <svg viewBox="0 0 120 110" aria-hidden="true"><path d="M60 8l4 12M82 14l-6 10M38 14l6 10" stroke="#F5C94A" strokeWidth="5" strokeLinecap="round" /><path d="M6 100a20 20 0 0 1 20-26h4a20 20 0 0 1 20 26Z" fill="#F5C94A" /><circle cx="28" cy="58" r="14" fill="#F5C94A" /><path d="M70 100a20 20 0 0 1 20-26h4a20 20 0 0 1 20 26Z" fill="#6AA0F0" /><circle cx="92" cy="58" r="14" fill="#6AA0F0" /><path d="M32 102a28 28 0 0 1 28-34a28 28 0 0 1 28 34Z" fill="#8A5FD0" /><circle cx="60" cy="42" r="18" fill="#8A5FD0" /></svg>,
  <svg viewBox="0 0 120 110" aria-hidden="true"><defs>{g('i5', '#FFFFFF', '#E9E0F5')}</defs><path d="M34 22v-8M82 22v-8" stroke="#A98BD9" strokeWidth="8" strokeLinecap="round" /><rect x="14" y="20" width="86" height="76" rx="12" fill="url(#i5)" /><path d="M14 32a12 12 0 0 1 12-12h62a12 12 0 0 1 12 12v8H14Z" fill="#8A5FD0" /><g fill="#D9CCF0"><rect x="26" y="52" width="14" height="12" rx="3" /><rect x="46" y="52" width="14" height="12" rx="3" /><rect x="66" y="52" width="14" height="12" rx="3" /><rect x="26" y="72" width="14" height="12" rx="3" /><rect x="46" y="72" width="14" height="12" rx="3" /></g><circle cx="88" cy="82" r="20" fill="#F5C94A" /><path d="M79 82l7 7 12-14" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>,
];
const steps: [string, string, string][] = [
  ['Apresentação da necessidade', 'A igreja, missão, ministério ou organização conta o desafio.', 'yellow'],
  ['Conhecimento do contexto', 'Buscamos entender as pessoas envolvidas e a realidade.', 'lilac'],
  ['Avaliação', 'Olhamos viabilidade, escopo e disponibilidade.', 'blue'],
  ['Possível conexão', 'Se for possível, aproximamos pessoas e competências.', 'green'],
  ['Próximos passos', 'Conversamos juntos sobre como seguir.', 'rose'],
];

export function Laboratorio() {
  const ref = useRef<HTMLDivElement>(null);
  useLaboratorioScene(ref);
  return (
    <Page title="Laboratório" description="O Laboratório de Projetos está em formação: igrejas, missões, ministérios e organizações cristãs podem apresentar necessidades para buscar soluções em colaboração.">
      <div className="lab-page" ref={ref}>
        <section className="lhero">
          <div className="lhero-copy">
            <h1><span className="line"><span>Necessidades reais,</span></span><span className="line"><span>talentos reunidos.</span></span></h1>
            <p className="lhero-text">O Laboratório de Projetos está em formação. A proposta é que igrejas, missões, ministérios e organizações cristãs apresentem desafios que possam encontrar soluções pela colaboração de pessoas com diferentes dons.</p>
            <Button to="/laboratorio/propor-projeto" arrow>Apresentar uma necessidade</Button>
          </div>
          <div className="lhero-art">
            <Img loading="eager" className="l-base" src="/images/laboratorio/base.webp" srcSet="/images/laboratorio/base-700.webp 700w, /images/laboratorio/base.webp 1332w" sizes="(max-width: 900px) 94vw, 640px" width="1332" height="1008" alt="Laptop roxo com uma interface de projetos, lâmpada acesa, planta e caneca, e um foguete decolando ao lado"  decoding="async" fetchPriority="high" />
            <Img loading="eager" className="l-raios" src="/images/laboratorio/raios.webp" alt="" aria-hidden="true"  decoding="async" width="1332" height="1008" />
            <Img loading="eager" className="l-foguete" src="/images/laboratorio/foguete.webp" alt="" aria-hidden="true"  decoding="async" width="1332" height="1008" />
          </div>
        </section>
        <section className="journey">
          <h2 className="j-title">Como o caminho acontece<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg></h2>
          <div className="j-wrap">
            <svg className="j-line" aria-hidden="true"><defs><mask id="jm" maskUnits="userSpaceOnUse" x="-50" y="-50" width="4000" height="6000"><path className="j-mask" pathLength={1} fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" /></mask></defs><path className="j-dots" fill="none" mask="url(#jm)" /></svg>
            <ol className="j-list">
              {steps.map(([t, d, c], i) => (
                <li key={t} className={`j-card ${c}`} style={{ gridRow: `${i * 4 + 1} / span 5` }}>
                  <Pin />
                  <span className="j-num">{i + 1}</span>
                  <h3>{t}</h3><p>{d}</p>
                  <div className="j-icon">{icons[i]}</div>
                </li>
              ))}
            </ol>
          </div>
          <p className="j-note"><Info aria-hidden size={26} />O envio de uma proposta não garante sua execução.</p>
        </section>
        <section className="ldesafio">
          <div className="ldesafio-copy">
            <h2><span className="line"><span>Há um desafio</span></span><span className="line"><span>pedindo <em>ajuda?<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C70 4 200 2 296 8" /></svg></em></span></span></h2>
            <p className="ldesafio-text">Igrejas, missões, ministérios e organizações cristãs podem apresentar suas necessidades. Vamos conhecer o contexto e buscar possibilidades de colaboração.</p>
            <Button to="/laboratorio/propor-projeto" arrow>Apresentar uma necessidade</Button>
            <p className="ldesafio-note">Cada proposta será avaliada considerando seu contexto, viabilidade e disponibilidade de pessoas para colaborar. O envio não garante a realização do projeto.</p>
          </div>
          <div className="ldesafio-art"><Img src="/images/laboratorio/desafio.webp" width="1387" height="1106" alt="Prancheta de checklist com balões de igreja, pessoas e código, e um alvo com uma seta"  decoding="async" loading="lazy" /></div>
        </section>
      </div>
    </Page>
  );
}
