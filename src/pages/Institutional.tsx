import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { Page, Cta, art } from './shared';

export const Simple = ({ title, text }: { title: string; text: string }) => (
  <Page key={title} title={title} noindex={title === 'Página não encontrada'} description={text}><section className="simple"><h1>{title}</h1><p>{text}</p><Button to="/" variant="secondary">Voltar ao início</Button></section></Page>
);
export const Ecossistema = () => (
  <Page title="O Ecossistema" description="Quatro frentes que se apoiam: Comunidades IDE, Academia T&F, Laboratório de Projetos e Experiências T&F. As Comunidades são o coração desta fase."><section className="simple"><h1>O Ecossistema</h1><p>Quatro frentes que se apoiam. As Comunidades são o coração desta fase.</p></section>
    <section><div className="grid">{[['/comunidade', 'Comunidades IDE', 'Em formação', 'blue w7'], ['/laboratorio', 'Laboratório de Projetos', 'Em formação', 'yellow w5'], ['/academia', 'Academia T&F', 'Em formação', 'lilac w5'], ['/experiencias', 'Experiências T&F', 'Possibilidade futura', 'pink w7']].map(([to, t, s, c]) => <Link key={to} to={to} className={`box ${c} rv`}><h2>{t}</h2><p>{s}</p></Link>)}</div></section></Page>
);
