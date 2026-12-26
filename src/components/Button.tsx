import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode, ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'light' | 'dark';
type Common = { variant?: Variant; arrow?: boolean; full?: boolean; children: ReactNode; className?: string };
type Props = Common & ({ to: string; href?: never } | { href: string; to?: never } | ({ to?: never; href?: never } & ButtonHTMLAttributes<HTMLButtonElement>));

/** Botão único do site. primary = azul (padrão dos Heroes); secondary = contorno; light = sobre fundo escuro; dark = redes sociais. */
export function Button(props: Props) {
  const { variant = 'primary', arrow, full, children, className = '', ...rest } = props;
  const cls = `btn btn--${variant}${full ? ' btn--full' : ''} ${className}`.trim();
  const inner = <>{children}{arrow && <ArrowRight aria-hidden size={20} />}</>;
  if ('to' in rest && rest.to) return <Link to={rest.to} className={cls}>{inner}</Link>;
  if ('href' in rest && rest.href) return <a href={rest.href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>;
  const { to: _t, href: _h, ...btn } = rest as ButtonHTMLAttributes<HTMLButtonElement> & { to?: string; href?: string };
  return <button type="button" className={cls} {...btn}>{inner}</button>;
}
