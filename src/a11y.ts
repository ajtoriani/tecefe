import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type Prefs = { size: number; contrast: boolean; invert: boolean; gray: boolean; links: boolean; readable: boolean; motion: boolean };
export const defaultPrefs: Prefs = { size: 1, contrast: false, invert: false, gray: false, links: false, readable: false, motion: false };
const KEY = 'tf-a11y';

export function loadPrefs(): Prefs {
  try { return { ...defaultPrefs, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...defaultPrefs }; }
}
export function savePrefs(p: Prefs) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* armazenamento indisponível */ } }

/** Aplica as preferências no <html>. Só guarda escolhas de acessibilidade, nada pessoal. */
export function applyPrefs(p: Prefs, before?: Prefs) {
  const h = document.documentElement, c = h.classList;
  h.style.fontSize = p.size === 1 ? '' : `${p.size * 100}%`;
  c.toggle('a11y-contrast', p.contrast); c.toggle('a11y-invert', p.invert); c.toggle('a11y-gray', p.gray);
  c.toggle('a11y-links', p.links); c.toggle('a11y-readable', p.readable); c.toggle('a11y-motion', p.motion);
  h.style.filter = [p.invert && 'invert(1) hue-rotate(180deg)', p.gray && 'grayscale(1)'].filter(Boolean).join(' ');
  if (before && p.motion !== before.motion) {
    if (p.motion) { // para animações em andamento: volta ao estado final e para tudo
      ScrollTrigger.getAll().forEach(t => t.kill(true));
      gsap.globalTimeline.getChildren(true, true, true).forEach(t => { try { t.revert(); } catch { t.kill(); } });
    } else location.reload(); // religar as animações exige recarregar a página
  }
}

/** Faz o GSAP (matchMedia) respeitar "Reduzir animações" do painel, como se fosse a preferência do sistema. */
export function installMotionShim() {
  const real = window.matchMedia.bind(window);
  window.matchMedia = (q: string) => {
    if (document.documentElement.classList.contains('a11y-motion') && q.includes('prefers-reduced-motion')) {
      const reduce = q.includes('reduce') && !q.includes('no-preference');
      const noop = () => {};
      return { matches: reduce, media: q, onchange: null, addListener: noop, removeListener: noop, addEventListener: noop, removeEventListener: noop, dispatchEvent: () => false } as unknown as MediaQueryList;
    }
    return real(q);
  };
}
