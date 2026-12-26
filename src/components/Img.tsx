import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import imageSizes from '../imageSizes.json';

const sizes = imageSizes as unknown as Record<string, [number, number]>;
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

/**
 * <img> do site: informa largura e altura (sem deslocamento de layout) e, fora da primeira dobra,
 * só baixa o arquivo quando a imagem está perto da tela, para não competir com o conteúdo principal.
 */
export function Img({ loading = 'lazy', src, srcSet, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(loading === 'eager');
  useEffect(() => {
    const el = ref.current;
    if (near || !el) return;
    if (!('IntersectionObserver' in window)) { setNear(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  const s = sizes[String(src ?? '').replace(/^\//, '')];
  return <img ref={ref} decoding="async" loading="eager" width={s?.[0]} height={s?.[1]} alt="" {...props} src={near ? src : BLANK} srcSet={near ? srcSet : undefined} />;
}
