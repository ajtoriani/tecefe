import { Img } from '../components/Img';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { communities } from '../config';
const art = (n: string, cls = '') => <Img className={cls} src={`/images/illustrations/${n}.webp`} alt="" loading="lazy" />;

export const Manifesto = () => (
  <section className="manifesto">
    <h2 className="reveal">O que recebemos também pode se tornar serviço.</h2>
    {art('mesa', 'desk float')}
    <div className="reveal text"><p>Cada pessoa carrega algo que pode compartilhar: um conhecimento, uma habilidade, uma ideia ou simplesmente a disposição de aprender. Acreditamos que esses dons ganham ainda mais sentido quando encontram outros dons. É assim que criamos conexões, crescemos juntos e descobrimos novas maneiras de servir ao Reino de Deus.</p></div>
    <blockquote className="reveal">Cada um exerça o dom que recebeu para servir aos outros.<cite>1 Pedro 4:10</cite></blockquote>
  </section>
);

export const Invite = () => (
  <section className="invite">
    <div className="gang reveal">{communities.map(c => <Img key={c.slug} src={`/images/mascots/${c.slug}.webp`} alt=""  decoding="async" loading="lazy" />)}</div>
    <h2 className="reveal">Tem lugar para você nessa caminhada.</h2>
    <p>Você pode chegar com experiência, com perguntas ou só com vontade de conhecer gente que compartilha da mesma fé. Venha como está e vamos descobrir juntos.</p>
    <div className="row"><Button to="/participar" arrow>Faça parte do movimento</Button><Button to="/sobre" variant="secondary">Conheça nossa história</Button></div>
  </section>
);
