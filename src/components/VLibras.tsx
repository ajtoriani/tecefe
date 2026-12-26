import { useEffect } from 'react';

declare global { interface Window { VLibras?: { Widget: new (url: string) => unknown }; __vlibrasStarted?: boolean } }
const SRC = 'https://vlibras.gov.br/app/vlibras-plugin.js', APP = 'https://vlibras.gov.br/app';

/**
 * Widget oficial do VLibras (gov.br). Fica montado uma única vez, fora das rotas, e o script é carregado
 * só quando o navegador está ocioso, para nunca atrasar o site nem quebrar se o serviço externo falhar.
 */
export function VLibras() {
  useEffect(() => {
    if (window.__vlibrasStarted) return;
    window.__vlibrasStarted = true;
    const start = () => {
      const s = document.createElement('script');
      s.src = SRC; s.async = true;
      s.onload = () => { try { if (window.VLibras) new window.VLibras.Widget(APP); } catch { /* serviço indisponível: o site segue normal */ } };
      s.onerror = () => { /* sem rede ou bloqueado: nada a fazer */ };
      document.body.appendChild(s);
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const go = () => (idle ? idle(start, { timeout: 4000 }) : setTimeout(start, 2500));
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
  }, []);
  return (
    <div className="vlibras-host">
      {/* Estrutura exigida pelo widget oficial */}
      <div {...{ vw: '' }} className="enabled">
        <div {...{ 'vw-access-button': '' }} className="active" />
        <div {...{ 'vw-plugin-wrapper': '' }}><div className="vw-plugin-top-wrapper" /></div>
      </div>
    </div>
  );
}
