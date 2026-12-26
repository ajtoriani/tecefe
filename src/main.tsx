import { StrictMode, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation, useRoutes } from 'react-router-dom';
import '@fontsource/bricolage-grotesque/latin-700.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import './styles/tokens.css';
import './styles/main.css';
import './styles/buttons.css';
import './styles/a11y.css';
import { Header, Footer } from './components/Layout';
import { routes } from './routes';
import { ErrorBoundary } from './components/ErrorBoundary';
import { VLibras } from './components/VLibras';
import { AccessibilityPanel } from './components/Accessibility';
import { applyPrefs, installMotionShim, loadPrefs } from './a11y';

applyPrefs(loadPrefs());
installMotionShim();

/** Volta ao topo ANTES de a nova página montar as animações (o ScrollTrigger calcula posições com base no scroll atual). */
const ScrollReset = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => { scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
};
const App = () => useRoutes(routes);

createRoot(document.getElementById('root')!).render(
  <StrictMode><ErrorBoundary><BrowserRouter>
    <ScrollReset /><a href="#conteudo" className="skip">Pular para o conteúdo</a><Header />
    <main id="conteudo"><App /></main><Footer /><AccessibilityPanel /><VLibras />
  </BrowserRouter></ErrorBoundary></StrictMode>,
);
