// Gera sitemap.xml e completa o robots.txt. Informe o endereço final: SITE_URL=https://seu-dominio.com.br npm run build
import { writeFileSync, appendFileSync, existsSync } from 'node:fs';
const site = (process.env.SITE_URL || '').replace(/\/$/, '');
if (!site) { console.warn('[seo] SITE_URL não definido: sitemap.xml não foi gerado. Defina o domínio ao publicar.'); process.exit(0); }
const routes = ['/', '/comunidade', '/comunidades/programai', '/comunidades/comunicai', '/comunidades/ilustrai', '/laboratorio', '/laboratorio/propor-projeto', '/participar', '/sobre', '/ecossistema'];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${site}${r}</loc></url>`).join('\n')}\n</urlset>\n`;
writeFileSync('dist/sitemap.xml', xml);
if (existsSync('dist/robots.txt')) appendFileSync('dist/robots.txt', `Sitemap: ${site}/sitemap.xml\n`);
console.log(`[seo] sitemap.xml gerado para ${site}`);
