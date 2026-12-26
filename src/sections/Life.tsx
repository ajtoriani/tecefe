import { Img } from '../components/Img';
import { useRef } from 'react';
import { useLifeScene } from '../animations/useLifeScene';
import '../styles/life.css';

const cards = [
  ['encontros', 'Encontros', 'Momentos para compartilhar experiências, conhecer pessoas e fortalecer os laços que nos unem.'],
  ['conversas', 'Conversas', 'Um espaço para trocar ideias, fazer perguntas, dividir descobertas e aprender uns com os outros.'],
  ['amizades', 'Amizades', 'Mais do que interesses em comum, queremos construir vínculos e encontrar pessoas com quem compartilhar a caminhada.'],
  ['oracao', 'Oração e comunhão', 'Compartilhar a fé, apresentar nossos caminhos a Deus e fortalecer uns aos outros em oração.'],
  ['aprendizado', 'Aprendizado compartilhado', 'Todos têm algo a ensinar e algo a aprender. Quando o conhecimento circula, crescemos juntos.'],
];
const dots = [[21.93, 34.02, 11.14], [36.99, 34.02, 11.14], [52.05, 34.02, 11.14], [65.27, 68.44, 6.09], [73.46, 68.44, 6.09], [81.72, 68.44, 6.09]];
const src = (n: string) => `/images/community/${n}.webp`;

export function Life() {
  const ref = useRef<HTMLElement>(null);
  useLifeScene(ref);
  return (
    <section className="moments" ref={ref}>
      <h2>A comunidade acontece nos pequenos encontros.</h2>
      <p className="moments-sub">Em conversas, amizades, oração e aprendizado, vamos criando vínculos e crescendo juntos.</p>
      <div className="moments-grid">
        {cards.map(([id, title, text]) => (
          <article key={id} className={`moment ${id}`}>
            <div className="words"><h3>{title}</h3><p>{text}</p></div>
            <div className="pic">
              <div className="layers">
                <Img className="base" src={src(id)} alt=""  decoding="async" loading="lazy" />
                <Img className="extra" src={src(`${id}-extra`)} alt=""  decoding="async" loading="lazy" />
                {id === 'conversas' && dots.map(([l, t, w], i) => <Img key={i} className="dot" src={src(`ponto${i}`)} alt="" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%` }}  decoding="async" loading="lazy" />)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
