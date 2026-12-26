import { Img } from '../components/Img';
import { useRef } from 'react';
import { useCarryScene } from '../animations/useCarryScene';
import '../styles/carry.css';

type P = [left: number, top: number, width: number]; // em % da área da seção
/** [arquivo, grupo da animação, desktop, mobile, flutua?, espelhar?] — arquivos em public/images/talentos/ */
const items: [string, 'fita' | 'folha' | 'lado' | 'cima' | 'base' | 'brilho', P, P | null, boolean?, boolean?][] = [
  ['fita-amarela', 'fita', [22, 73, 40], null],
  ['fita-roxa', 'fita', [62, 82, 32], null],
  ['folha-1', 'folha', [29, 47, 6.8], [1, 35, 11]],
  ['folha-1', 'folha', [80, 25, 6.5], null, false, true],
  ['folha-2', 'folha', [28.5, 84, 8], null],
  ['megafone', 'lado', [33.6, 40, 14.5], [3, 16, 29], true],
  ['violao', 'lado', [26.5, 54, 12.9], [3, 46, 16]],
  ['fones-musica', 'lado', [35.5, 67, 13.3], [14, 60, 23], true],
  ['notebook-codigo', 'cima', [54.7, 15, 25], [41, 2, 56], true],
  ['paleta-pincel', 'cima', [73.5, 27, 21], [68, 25, 30], true],
  ['livros', 'base', [75, 54, 17.5], [62, 45, 34]],
  ['livro-aberto', 'base', [78, 70, 18.5], [58, 66, 39]],
  ['claquete', 'base', [66, 66, 12.3], [10, 80, 22]],
  ['camera', 'base', [62, 78, 11.8], [38, 81, 21], true],
  ['brilhos-topo', 'brilho', [50.5, 5, 6], [24, 4, 12]],
  ['brilhos-claquete', 'brilho', [46, 30, 6.5], [60, 20, 11]],
  ['estrela-1', 'brilho', [90, 51, 3.4], [88, 42, 7]],
  ['estrela-2', 'brilho', [23, 68, 2.6], null],
];

export function Carry() {
  const ref = useRef<HTMLElement>(null);
  useCarryScene(ref);
  const css = (d: P, m: P | null, flip?: boolean): React.CSSProperties => ({ '--x': `${d[0]}%`, '--y': `${d[1]}%`, '--w': `${d[2]}%`, ...(m ? { '--mx': `${m[0]}%`, '--my': `${m[1]}%`, '--mw': `${m[2]}%` } : { '--mh': 'none' }), ...(flip ? { '--flip': -1 } : {}) } as Record<string, string | number>) as React.CSSProperties;
  return (
    <section className="carry" ref={ref}>
      <div className="carry-copy">
        <h2>O que você carrega também tem lugar aqui.</h2>
        <p className="carry-sub">Seus conhecimentos, suas experiências, suas ideias e até aquilo que você ainda está aprendendo podem fazer parte dessa caminhada.</p>
      </div>
      <div className="carry-stage" aria-hidden="true">
        <div className={`obj hand`} style={css([44.1, 46, 27.3], [31, 27, 40])}><Img src="/images/talentos/mao-caneta.webp" alt=""  decoding="async" loading="lazy" width="511" height="538" /></div>
        {items.map(([f, g, d, m, float, flip], i) => (
          <div key={i} className={`obj ${g}${float ? ' float' : ''}${m ? '' : ' nomobile'}`} style={css(d, m, flip)}><Img src={`/images/talentos/${f}.webp`} alt=""  decoding="async" loading="lazy" /></div>
        ))}
      </div>
      <p className="sr">Aprender, compartilhar e servir: tecnologia, comunicação, arte, música, educação e audiovisual são alguns dos talentos que podem fazer parte da caminhada.</p>
    </section>
  );
}
