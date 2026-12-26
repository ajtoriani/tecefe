import { useEffect, useRef, useState } from 'react';
import { Accessibility as AccessIcon, X, Minus, Plus, RotateCcw, Contrast, Droplet, Link2, Type, PauseCircle, SunMoon } from 'lucide-react';
import { applyPrefs, defaultPrefs, loadPrefs, savePrefs, type Prefs } from '../a11y';

const SIZES = [1, 1.1, 1.2, 1.35, 1.5];

export function AccessibilityPanel() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs);
  const [msg, setMsg] = useState('');
  const btn = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  const set = (p: Partial<Prefs>, say?: string) => { const n = { ...prefs, ...p }; setPrefs(n); applyPrefs(n, prefs); savePrefs(n); if (say) setMsg(say); };

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>('button, [tabindex]')?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const out = (e: PointerEvent) => { const t = e.target as Node; if (!panel.current?.contains(t) && !btn.current?.contains(t)) setOpen(false); };
    addEventListener('keydown', key); addEventListener('pointerdown', out);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', out); };
  }, [open]);

  const i = SIZES.indexOf(prefs.size);
  const Toggle = ({ k, icon, label }: { k: keyof Omit<Prefs, 'size'>; icon: React.ReactNode; label: string }) => (
    <button type="button" className="a11y-opt" aria-pressed={prefs[k]} onClick={() => set({ [k]: !prefs[k] } as Partial<Prefs>, `${label}: ${!prefs[k] ? 'ativado' : 'desativado'}`)}>{icon}<span>{label}</span></button>
  );
  return (
    <div className="a11y">
      <button ref={btn} type="button" className="a11y-fab" aria-expanded={open} aria-controls="a11y-panel" aria-label="Abrir ferramentas de acessibilidade" onClick={() => setOpen(!open)}><AccessIcon size={30} aria-hidden /></button>
      {open && (
        <div id="a11y-panel" ref={panel} className="a11y-panel" role="dialog" aria-label="Ferramentas de acessibilidade">
          <div className="a11y-head"><h2>Acessibilidade</h2><button type="button" className="a11y-close" aria-label="Fechar painel" onClick={() => { setOpen(false); btn.current?.focus(); }}><X size={22} aria-hidden /></button></div>
          <div className="a11y-size" role="group" aria-label="Tamanho do texto">
            <button type="button" aria-label="Diminuir texto" disabled={i <= 0} onClick={() => set({ size: SIZES[i - 1] }, `Texto em ${Math.round(SIZES[i - 1] * 100)}%`)}><Minus size={20} aria-hidden /></button>
            <span aria-live="polite"><Type size={18} aria-hidden /> {Math.round(prefs.size * 100)}%</span>
            <button type="button" aria-label="Aumentar texto" disabled={i >= SIZES.length - 1} onClick={() => set({ size: SIZES[i + 1] }, `Texto em ${Math.round(SIZES[i + 1] * 100)}%`)}><Plus size={20} aria-hidden /></button>
            <button type="button" className="a11y-reset-size" onClick={() => set({ size: 1 }, 'Tamanho do texto restaurado')}>Restaurar</button>
          </div>
          <div className="a11y-grid">
            <Toggle k="contrast" icon={<Contrast size={22} aria-hidden />} label="Alto contraste" />
            <Toggle k="invert" icon={<SunMoon size={22} aria-hidden />} label="Contraste invertido" />
            <Toggle k="gray" icon={<Droplet size={22} aria-hidden />} label="Escala de cinza" />
            <Toggle k="links" icon={<Link2 size={22} aria-hidden />} label="Destacar links" />
            <Toggle k="readable" icon={<Type size={22} aria-hidden />} label="Texto mais legível" />
            <Toggle k="motion" icon={<PauseCircle size={22} aria-hidden />} label="Reduzir animações" />
          </div>
          <button type="button" className="a11y-reset" onClick={() => { set({ ...defaultPrefs }, 'Todas as configurações foram restauradas'); }}><RotateCcw size={18} aria-hidden /> Restaurar tudo</button>
          <p className="a11y-note">Este painel é um recurso complementar e não substitui outras medidas de acessibilidade do site. Suas escolhas ficam salvas apenas neste navegador.</p>
          <p className="sr" role="status" aria-live="polite">{msg}</p>
        </div>
      )}
    </div>
  );
}
