import { Comunidade, CommunityPage } from './pages/Comunidade';
import { Participar, Propor } from './pages/Forms';
import { Laboratorio } from './pages/Laboratorio';
import { Sobre } from './pages/Sobre';
import { Navigate, type RouteObject } from 'react-router-dom';
import Home from './pages/Home';
import { Ecossistema, Simple } from './pages/Institutional';

export const routes: RouteObject[] = [
  { path: '/', element: <Home /> },
  { path: '/comunidade', element: <Comunidade /> },
  { path: '/comunidades', element: <Navigate to="/comunidade" replace /> },
  { path: '/comunidades/:slug', element: <CommunityPage /> },
  { path: '/laboratorio', element: <Laboratorio /> },
  { path: '/laboratorio/propor-projeto', element: <Propor /> },
  { path: '/participar', element: <Participar /> },
  { path: '/sobre', element: <Sobre /> },
  { path: '/ecossistema', element: <Ecossistema /> },
  { path: '/academia', element: <Simple title="Academia T&F" text="Em formação. A ideia é começar com conteúdos curtos e práticos." /> },
  { path: '/experiencias', element: <Simple title="Experiências T&F" text="Possibilidade futura: encontros, podcast, oficinas e mentorias." /> },
  { path: '*', element: <Simple title="Página não encontrada" text="Este endereço não existe." /> },
];
