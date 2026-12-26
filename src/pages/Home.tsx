import { useEffect, useRef } from 'react';
import { setSeo } from '../seo';
import { Hero } from '../sections/Hero';
import { Manifesto, Invite } from '../sections/Story';
import { Life } from '../sections/Life';
import { Lab } from '../sections/Lab';
import { Carry } from '../sections/Carry';
import { Communities } from '../sections/Communities';
import { useHomeAnimations } from '../animations/useHomeAnimations';
export default function Home() {
  useEffect(() => { setSeo({ title: 'Tecnologia & Fé | Muitos dons. Um mesmo propósito.', description: 'A Tecnologia & Fé é um movimento cristão de pessoas com diferentes dons que querem caminhar juntas e colocar conhecimento, talentos e criatividade a serviço do Reino.' }); }, []);
  const ref = useRef<HTMLDivElement>(null);
  useHomeAnimations(ref);
  return <div ref={ref}><Hero /><Manifesto /><Communities /><Life /><Lab /><Carry /><Invite /></div>;
}
