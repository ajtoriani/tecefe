import { Brush, Palette, AppWindow, Image as ImageIcon, CodeXml, Monitor, PenTool, ChartNoAxesColumn, Settings, Cloud, ShieldCheck, Megaphone, Share2, FileText, CirclePlay, Layers, Star, Landmark, PenLine, UsersRound, Sparkles } from 'lucide-react';
import { CommunityLanding, type Landing } from './CommunityLanding';

const programai: Landing = {
  slug: 'programai', name: 'Ide e Programai', theme: 'blue', labelIcon: <CodeXml size={20} aria-hidden />,
  seo: 'Ide e Programai: a comunidade de tecnologia da Tecnologia & Fé, em formação, para quem acredita que desenvolvimento, criatividade e propósito podem caminhar juntos.',
  title: [{ t: 'Um dom que se' }, { t: 'escreve em ', a: 'código.' }],
  lead: 'A comunidade de tecnologia da Tecnologia & Fé, para quem acredita que desenvolvimento, criatividade e propósito podem caminhar juntos.',
  mascot: { src: '/images/mascots/programai.webp', alt: 'Mascote azul do Ide e Programai segurando um notebook' },
  decor: [{ k: 'text', v: '{ }' }, { k: 'text', v: '</>' }, { k: 'text', v: 'const fé = true;', cursor: true }, { k: 'text', v: '<Reino />' }, { k: 'text', v: 'npm run servir' }, { k: 'text', v: '[ ]' }],
  universe: { title: 'O que é a Ide e Programai?', text: 'Um espaço para pessoas que amam tecnologia e desejam usar esse conhecimento para servir ao Reino de Deus.', pillars: [
    { img: '/images/programai/pilar-codigo.webp', title: 'Desenvolver', text: 'Programar, criar soluções e tirar ideias do papel.' },
    { img: '/images/programai/pilar-pessoas.webp', title: 'Aprender juntos', text: 'Trocar conhecimentos, experimentar ferramentas e crescer em comunidade.' },
    { img: '/images/programai/pilar-servir.webp', title: 'Servir', text: 'Aplicar a tecnologia em projetos que geram impacto no Reino.' }] },
  live: { text: 'Queremos criar espaços para compartilhar conhecimentos, trocar experiências e dar vida a ideias que servem a Deus.', art: { src: '/images/programai/notebook-livros.webp', alt: 'Notebook com símbolo de código, livros e uma caneca' }, checkImg: '/images/programai/check.webp',
    items: ['Compartilhar conhecimentos e experiências.', 'Explorar ferramentas e possibilidades.', 'Construir ideias e soluções juntos.'] },
  start: { title: 'Você não precisa saber tudo para começar.', text: 'Talvez você já trabalhe na área. Talvez esteja estudando, descobrindo novas ferramentas ou ainda tentando entender onde seu talento pode florescer. O importante é ter disposição para aprender, compartilhar e caminhar junto.' },
  areas: { title: 'Áreas e interesses', text: 'Alguns dos temas que fazem parte das conversas, estudos e projetos da comunidade:', list: [
    { icon: <Monitor size={20} aria-hidden />, label: 'Front-end' }, { icon: <CodeXml size={20} aria-hidden />, label: 'Back-end' }, { icon: <PenTool size={20} aria-hidden />, label: 'UX/UI' },
    { icon: <ChartNoAxesColumn size={20} aria-hidden />, label: 'Dados e IA' }, { icon: <Settings size={20} aria-hidden />, label: 'Automação' }, { icon: <Cloud size={20} aria-hidden />, label: 'Cloud' }, { icon: <ShieldCheck size={20} aria-hidden />, label: 'Segurança' }] },
};

const comunicai: Landing = {
  slug: 'comunicai', name: 'Ide e Comunicai', theme: 'green', labelIcon: <Megaphone size={20} aria-hidden />,
  seo: 'Ide e Comunicai: a comunidade de comunicação da Tecnologia & Fé, em formação, para quem acredita que boas histórias, criatividade e comunicação podem servir ao Reino.',
  title: [{ t: 'Histórias também' }, { t: '', a: 'aproximam.' }],
  lead: 'A comunidade de comunicação da Tecnologia & Fé, para quem acredita que boas histórias, criatividade e comunicação podem servir ao Reino.',
  mascot: { src: '/images/mascots/comunicai.webp', alt: 'Mascote verde do Ide e Comunicai com celular e megafone' },
  decor: [{ k: 'bubble' }, { k: 'wave' }, { k: 'text', v: 'boas histórias' }, { k: 'text', v: '“ ”' }, { k: 'bubble' }, { k: 'text', v: '#fé' }],
  universe: { title: 'A comunicação também é uma forma de servir.', text: 'Um espaço para pessoas que desejam compartilhar ideias, desenvolver sua criatividade e encontrar formas de comunicar a fé com verdade e propósito.', pillars: [
    { icon: <PenLine size={34} />, title: 'Expressar', text: 'Transformar ideias e mensagens em conteúdos que aproximam pessoas.' },
    { icon: <UsersRound size={34} />, title: 'Conectar', text: 'Criar pontes por meio de histórias, criatividade e comunicação.' },
    { icon: <Sparkles size={34} />, title: 'Servir', text: 'Usar a comunicação para fortalecer iniciativas que fazem a diferença no Reino.' }] },
  live: { text: 'Queremos criar espaços para compartilhar ideias, trocar referências e descobrir novas maneiras de comunicar aquilo em que acreditamos.', art: { src: '/images/comunicai/estudio.webp', alt: 'Notebook exibindo um vídeo, com claquete e microfone' },
    items: ['Compartilhar ideias, referências e experiências.', 'Explorar formatos, linguagens e estratégias criativas.', 'Desenvolver conteúdos e projetos juntos.'] },
  start: { title: 'Toda boa história pode começar com você.', text: 'Talvez você goste de escrever, criar vídeos, pensar em estratégias, compartilhar ideias ou simplesmente encontrar novas formas de se expressar. Seu conhecimento e sua criatividade podem encontrar espaço nessa caminhada.' },
  areas: { title: 'Áreas e interesses', text: 'Alguns dos temas que fazem parte das conversas, estudos e projetos da comunidade:', list: [
    { icon: <Megaphone size={20} aria-hidden />, label: 'Marketing' }, { icon: <Share2 size={20} aria-hidden />, label: 'Redes sociais' }, { icon: <FileText size={20} aria-hidden />, label: 'Conteúdo' },
    { icon: <CirclePlay size={20} aria-hidden />, label: 'Audiovisual' }, { icon: <Layers size={20} aria-hidden />, label: 'Storytelling' }, { icon: <Star size={20} aria-hidden />, label: 'Branding' }, { icon: <Landmark size={20} aria-hidden />, label: 'Comunicação institucional' }] },
};

const ilustrai: Landing = {
  slug: 'ilustrai', name: 'Ide e Ilustrai', theme: 'pink', labelIcon: <Brush size={20} aria-hidden />,
  seo: 'Ide e Ilustrai: a comunidade de artes visuais da Tecnologia & Fé, em formação, para quem acredita que a criatividade também é um dom que pode servir ao Reino.',
  title: [{ t: 'O que se imagina' }, { t: 'pode ganhar ', a: 'forma.' }],
  lead: 'A comunidade de artes visuais da Tecnologia & Fé, para quem acredita que a criatividade também é um dom que pode servir ao Reino.',
  mascot: { src: '/images/mascots/ilustrai.webp', alt: 'Mascote rosa do Ide e Ilustrai com boina, paleta e pincel' },
  decor: [{ k: 'stroke', v: 'pencil' }, { k: 'stroke', v: 'brush' }, { k: 'shape', v: 'circle' }, { k: 'shape', v: 'triangle' }, { k: 'dots' }, { k: 'shape', v: 'square' }],
  universe: { title: 'A criatividade também é uma forma de servir.', text: 'Um espaço para pessoas que gostam de criar, experimentar linguagens visuais e compartilhar ideias, colocando seus talentos a serviço do Reino de Deus.', pillars: [
    { icon: <Brush size={34} />, title: 'Criar', text: 'Expressar ideias, mensagens e histórias por meio da arte.' },
    { icon: <UsersRound size={34} />, tone: 'lilac', title: 'Compartilhar', text: 'Trocar referências, técnicas e processos criativos.' },
    { icon: <Sparkles size={34} />, tone: 'yellow', title: 'Servir', text: 'Aplicar a criatividade em projetos que comunicam a fé e geram impacto.' }] },
  live: { text: 'Queremos criar espaços para compartilhar processos criativos, descobrir novas possibilidades e transformar ideias em expressões que podem alcançar pessoas.', art: { src: '/images/ilustrai/tablet.webp', alt: 'Tablet de desenho com um traço e um porta-lápis com lápis coloridos' },
    items: ['Compartilhar processos e referências visuais.', 'Explorar técnicas e linguagens criativas.', 'Desenvolver ideias e projetos juntos.'] },
  start: { title: 'Sua criatividade também tem lugar aqui.', text: 'Talvez você desenhe, ilustre, trabalhe com design ou esteja apenas descobrindo seu jeito de criar. Não importa se seu trabalho está pronto ou se ainda está em construção. Queremos um espaço onde diferentes experiências possam se encontrar e crescer juntas.' },
  areas: { title: 'Áreas e interesses', text: 'Alguns dos temas que fazem parte das conversas, estudos e projetos da comunidade:', list: [
    { icon: <Palette size={20} aria-hidden />, label: 'Ilustração' }, { icon: <Monitor size={20} aria-hidden />, label: 'Design gráfico' }, { icon: <Layers size={20} aria-hidden />, label: 'Identidade visual' },
    { icon: <AppWindow size={20} aria-hidden />, label: 'Interfaces' }, { icon: <PenTool size={20} aria-hidden />, label: 'Direção de arte' }, { icon: <ImageIcon size={20} aria-hidden />, label: 'Artes visuais' }] },
};

export const ProgramaiPage = () => <CommunityLanding cfg={programai} />;
export const ComunicaiPage = () => <CommunityLanding cfg={comunicai} />;
export const IlustraiPage = () => <CommunityLanding cfg={ilustrai} />;
