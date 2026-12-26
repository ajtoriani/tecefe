# Tecnologia & Fé

Site em React + TypeScript + Vite, com CSS próprio, GSAP/ScrollTrigger, Lucide e React Router.
Requisitos: Node 20.19 ou mais recente.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # gera dist/
    npm run preview   # serve o build local

## Antes de publicar
- **Domínio e sitemap:** `SITE_URL=https://seu-dominio.com.br npm run build` gera `dist/sitemap.xml` e completa o `robots.txt`.
- **Formulários:** cole os endereços de envio em `src/config.ts` (`FORM_URL` e `LAB_FORM_URL`). Enquanto estiverem vazios, os botões de envio ficam desativados.
- **Aviso de privacidade:** publique antes de ativar os formulários.
- **Rotas:** a hospedagem deve entregar `index.html` em todas as rotas (já incluídos `vercel.json` e `public/_redirects`).
- **Cache:** configure cache longo para `/assets/*` (arquivos com hash).

## Acessibilidade
- Painel próprio (botão no canto inferior esquerdo): tamanho do texto, alto contraste, contraste invertido, escala de cinza, destacar links, texto mais legível e reduzir animações. As escolhas ficam só no navegador (`localStorage`, chave `tf-a11y`).
- VLibras oficial (gov.br), carregado quando o navegador está ocioso; se o serviço falhar, o site segue normal.

## Estrutura
- `src/components/Button.tsx` e `src/styles/buttons.css`: sistema único de botões.
- `src/components/Img.tsx`: imagens com largura/altura e carregamento sob demanda (`src/imageSizes.json` guarda as dimensões).
- `src/seo.ts`: título, descrição, Open Graph e canonical por página.
- `src/animations/`: uma rotina de GSAP por página/seção, sempre revertida ao sair.
- `src/a11y.ts`: preferências de acessibilidade (inclui o ajuste que faz o GSAP respeitar "Reduzir animações").
