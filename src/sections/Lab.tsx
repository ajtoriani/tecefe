import { useRef } from 'react';
import { Button } from '../components/Button';
import { CodeXml, Lightbulb, UsersRound } from 'lucide-react';
import { useLabScene } from '../animations/useLabScene';
import '../styles/lab.css';

const ink = '#263D63';

export function Lab() {
  const ref = useRef<HTMLElement>(null);
  useLabScene(ref);
  return (
    <section className="lab" ref={ref}>
      <div className="lab-copy">
        <h2>Uma necessidade pode encontrar muitos talentos.</h2>
        <p className="lab-sub">Igrejas, missões, ministérios e organizações cristãs também fazem parte desse movimento. Conte o que você precisa e vamos buscar caminhos para construir uma solução em conjunto.</p>
        <Button to="/laboratorio/propor-projeto" arrow>Apresentar uma necessidade</Button>
        <p className="lab-note">Cada proposta será analisada considerando seu contexto, viabilidade e disponibilidade de pessoas para colaborar. O envio não garante a realização do projeto.</p>
      </div>
      <svg className="lab-art" viewBox="0 0 800 760" role="img" aria-label="Formas coloridas ligadas por linhas: uma necessidade chega ao laboratório e se conecta a uma igreja, a pessoas, ideias e tecnologia">
        <path className="wire" pathLength={1} d="M670 298H735Q775 298 775 338V512Q775 556 731 556H510Q470 556 470 596V660Q470 704 426 704H330" />
        <path className="wire" pathLength={1} d="M305 637V680" />
        <circle className="node" cx="47" cy="225" r="32" /><circle className="node" cx="305" cy="704" r="23" />
        <path className="shape" fill="#B4C9F2" d="M512 134A140 140 0 0 1 652 274H512Z" />
        <path className="shape" fill="#B4C9F2" d="M505 568H688C688 668 606 750 505 750Z" />
        <path className="shape" fill="#C9B6EA" d="M45 542C45 460 104 394 176 394V542Z" />
        <g className="shape drift"><rect fill="#F9DF9F" x="140" y="92" width="322" height="282" rx="125" />
          <path fill="#fff" stroke={ink} strokeWidth="13" strokeLinejoin="round" d="M272 147H330M278 150V225L238 303Q228 328 255 328H347Q374 328 364 303L324 225V150" />
          <path fill="#C9B6EA" d="M262 273H340L358 310Q362 321 347 321H255Q240 321 244 310Z" /></g>
        <g className="shape drift"><rect fill="#F7C7A6" x="418" y="308" width="308" height="206" rx="98" />
          <path fill="#263D63" d="M567 334h11v13h13v11h-13v18l52 40h-12v68h-33v-30a13 13 0 0 0-26 0v30h-33v-68h-12l48-40v-18h-13v-11h13z" /></g>
        <g className="shape drift"><circle fill="#B5DCC4" cx="305" cy="529" r="108" /><UsersRound x="240" y="464" size={130} color={ink} strokeWidth={2} /></g>
        <path className="wire" pathLength={1} d="M80 225H232" />
        <path className="wire tip" pathLength={1} d="M208 197L238 225L208 253" />
        <CodeXml className="symbol" x="660" y="120" size={116} color={ink} />
        <g className="symbol"><circle cx="100" cy="90" r="48" fill="#E9E5F8" /><Lightbulb x="70" y="60" size={60} color={ink} /></g>
        <path className="symbol" fill={ink} d="M122 605q6 30 32 36q-26 6-32 36q-6-30-32-36q26-6 32-36z" />
        <path className="symbol" stroke={ink} strokeWidth="13" strokeLinecap="round" d="M386 67l5-38M429 79l30-31M451 113h38" />
      </svg>
    </section>
  );
}
