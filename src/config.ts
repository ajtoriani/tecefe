/** Cole aqui o link do formulário único de interesse quando ele existir. */
export const FORM_URL = '';
export const communities = [
  { slug: 'programai', name: 'Ide e Programai', area: 'Tecnologia', text: 'Tirar dúvidas, dividir aprendizados e criar em boa companhia.', topics: ['Front e back-end', 'UX/UI', 'Dados e IA', 'Automação', 'Cloud', 'Segurança'], alt: 'Mascote azul com notebook' },
  { slug: 'comunicai', name: 'Ide e Comunicai', area: 'Comunicação', text: 'Comunicar com verdade, clareza e criatividade.', topics: ['Marketing', 'Redes sociais', 'Conteúdo', 'Audiovisual', 'Storytelling', 'Branding'], alt: 'Mascote verde com celular e megafone' },
  { slug: 'ilustrai', name: 'Ide e Ilustrai', area: 'Artes visuais', text: 'Mostrar o que cria, experimentar e crescer junto.', topics: ['Ilustração', 'Design gráfico', 'Identidade visual', 'Interfaces', 'Direção de arte'], alt: 'Mascote rosa com paleta e caneta digital' },
];

/** Cole em LAB_FORM_URL o endereço do serviço que receberá as necessidades (ex.: Formspree). */
export const LAB_FORM_URL = '';
export const navLinks = [['/', 'Início'], ['/comunidade', 'Comunidade'], ['/laboratorio', 'Laboratório'], ['/sobre', 'Sobre nós']];
/** Redes sociais: preencher apenas com links oficiais, como ['Instagram', 'https://...']. */
export const socials: [string, string][] = [];

/** Redes da idealizadora (Sobre nós) e canais oficiais da Tecnologia & Fé. */
export const founderLinks = [
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/ajtoriani/' },
  { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@ajtoriani' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/anajuliatoriani/' },
  { id: 'portfolio', label: 'Portfólio', url: 'https://anajuliatorianipessoa.vercel.app/' },
] as const;
export const orgChannels = [
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/tecnologiaefe/' },
  { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@tecnologiaefe' },
] as const;
