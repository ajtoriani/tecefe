/** Título, descrição, Open Graph e canonical por página (o endereço vem do próprio navegador, sem domínio fixo). */
const set = (sel: string, attr: string, val: string, create?: () => HTMLElement) => {
  let el = document.head.querySelector<HTMLElement>(sel);
  if (!el && create) { el = create(); document.head.appendChild(el); }
  el?.setAttribute(attr, val);
};
export function setSeo({ title, description, noindex }: { title: string; description?: string; noindex?: boolean }) {
  document.title = title;
  const url = location.origin + location.pathname;
  if (description) { set('meta[name=description]', 'content', description); set('meta[property="og:description"]', 'content', description); }
  set('meta[property="og:title"]', 'content', title);
  set('meta[property="og:url"]', 'content', url, () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:url'); return m; });
  set('link[rel=canonical]', 'href', url, () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; });
  const img = document.head.querySelector('meta[property="og:image"]'); img?.setAttribute('content', location.origin + '/og-image.png');
  let r = document.head.querySelector('meta[name=robots]');
  if (noindex) { if (!r) { r = document.createElement('meta'); r.setAttribute('name', 'robots'); document.head.appendChild(r); } r.setAttribute('content', 'noindex'); } else r?.remove();
}
