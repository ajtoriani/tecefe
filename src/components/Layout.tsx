import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { communities, navLinks, socials } from '../config';
import { Logo } from './ui';
import '../styles/pages.css';

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>('main, .footer');
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); document.querySelector<HTMLElement>('.burger')?.focus(); } };
    const wide = matchMedia('(min-width: 901px)'), grow = () => wide.matches && setOpen(false);
    document.body.style.overflow = 'hidden';
    behind.forEach(el => { el.inert = true; });
    addEventListener('keydown', key); wide.addEventListener('change', grow);
    return () => { document.body.style.overflow = ''; behind.forEach(el => { el.inert = false; }); removeEventListener('keydown', key); wide.removeEventListener('change', grow); };
  }, [open]);
  return (
    <header className={`top${open ? ' open' : ''}`}>
      <Logo />
      <div className="backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
      <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      <nav id="menu" aria-label="Principal" onClick={e => (e.target as HTMLElement).closest('a') && setOpen(false)}>
        {navLinks.map(([to, l]) => <NavLink key={to} to={to} end={to === '/'}>{l}</NavLink>)}
        <Link to="/participar" className="btn btn--primary btn--sm">Participar</Link>
      </nav>
    </header>
  );
}

export const Footer = () => (
  <footer className="footer site-footer">
    <div><Logo /><p>Muitos dons. Um mesmo propósito.</p><p>Capacitar. Conectar. Criar. Servir.</p></div>
    <nav aria-label="Rodapé"><strong>Navegar</strong>{[...navLinks, ['/participar', 'Participar']].map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</nav>
    <nav aria-label="Comunidades IDE"><strong>Comunidades IDE</strong>{communities.map(c => <Link key={c.slug} to={`/comunidades/${c.slug}`}>{c.name}</Link>)}</nav>
    {socials.length > 0 && <nav aria-label="Redes sociais"><strong>Redes</strong>{socials.map(([l, u]) => <a key={u} href={u}>{l}</a>)}</nav>}
    <p className="legal">Aviso de privacidade e informações institucionais: em preparação.</p>
  </footer>
);
