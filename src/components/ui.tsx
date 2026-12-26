import { Img } from './Img';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { type PointerEvent } from 'react';
import { communities } from '../config';

export const Logo = () => (
  <Link to="/" className="logo" aria-label="tecnologia & fé, início">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path fill="#6389C7" d="M4 25A21 21 0 0 1 25 4H46V46H4Z" /><path fill="#79A98C" d="M54 4H75A21 21 0 0 1 96 25V46H54Z" />
      <path fill="#E7A3BD" d="M4 54H46V96H25A21 21 0 0 1 4 75Z" /><path fill="#E9BE69" d="M54 54H96V75A21 21 0 0 1 75 96H54Z" />
    </svg>
    <span>tecnologia <em>&amp;</em> fé</span>
  </Link>
);

const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`);
  el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 6}deg`);
};
const rest = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };

export const CommunityCard = ({ c }: { c: (typeof communities)[number] }) => (
  <Link to={`/comunidades/${c.slug}`} className={`com ${c.slug}`} onPointerMove={tilt} onPointerLeave={rest}>
    <div><small>{c.area}, em formação</small><h3>{c.name}</h3><p>{c.text}</p><span className="more">Conhecer <ArrowUpRight size={18} aria-hidden /></span></div>
    <Img src={`/images/mascots/${c.slug}.webp`} alt={c.alt}  decoding="async" loading="lazy" />
  </Link>
);

