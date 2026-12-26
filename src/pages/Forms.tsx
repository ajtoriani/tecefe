import { Img } from '../components/Img';
import { Button } from '../components/Button';
import { useSearchParams, Link } from 'react-router-dom';
import { communities, FORM_URL, LAB_FORM_URL } from '../config';
import { Page, art } from './shared';

type F = [name: string, label: string, type?: string, options?: string[], required?: boolean];
function Fields({ url, fields, selected, submit }: { url: string; fields: F[]; selected?: string; submit: string }) {
  return (
    <form className="form" action={url || undefined} method="post" onSubmit={e => { if (!url) e.preventDefault(); }}>
      {!url && <p className="warn" role="note">Este formulário ainda não está conectado a um serviço de envio. Nada do que for digitado aqui é enviado ou guardado.</p>}
      {fields.map(([name, label, type = 'text', options, required = true]) => (
        <label key={name} className={type === 'area' ? 'full' : ''}>{label}{!required && ' (opcional)'}
          {type === 'area' ? <textarea name={name} rows={4} required={required} />
            : options ? <select name={name} required={required} key={selected} defaultValue={name === 'comunidade' ? selected : ''}><option value="" disabled>Escolha uma opção</option>{options.map(o => <option key={o}>{o}</option>)}</select>
              : <input name={name} type={type} required={required} />}
        </label>
      ))}
      <Button type="submit" full disabled={!url}>{url ? submit : 'Envio em breve'}</Button>
    </form>
  );
}
export function Participar() {
  const params = useSearchParams()[0], slug = params.get('comunidade'), vindoDe = params.get('origem') === 'comunidade';
  const selected = communities.find(c => c.slug === slug)?.name ?? '';
  return (
    <Page title="Participar" description="Demonstre interesse em fazer parte da Tecnologia & Fé. Um único formulário vale para todas as Comunidades IDE.">
      <section className="split"><aside>{vindoDe && <p className="origin">Você veio da página <Link to="/comunidade">Comunidade</Link>.</p>}<h1>Pode chegar como você está.</h1><p>Com experiência, com dúvidas, com habilidades ou só com vontade de aprender. Um único formulário vale para toda a Tecnologia &amp; Fé.</p>
        <ul className="mini">{communities.map(c => <li key={c.slug}><Link to={`/comunidades/${c.slug}`}><Img src={`/images/mascots/${c.slug}.webp`} alt=""  decoding="async" loading="lazy" />{c.name}</Link></li>)}</ul></aside>
        <Fields url={FORM_URL} selected={selected} submit="Enviar meu interesse" fields={[['nome', 'Nome'], ['email', 'E-mail', 'email'], ['whatsapp', 'WhatsApp', 'tel'], ['cidade', 'Cidade/Estado'], ['area', 'Área de interesse'], ['comunidade', 'Comunidade de interesse', 'text', [...communities.map(c => c.name), 'Ainda não sei']], ['apresentacao', 'Breve apresentação', 'area'], ['troca', 'O que gostaria de compartilhar ou aprender?', 'area']]} />
      </section>
    </Page>
  );
}
export const Propor = () => (
  <Page title="Apresentar uma necessidade" description="Igrejas, missões e organizações cristãs podem apresentar uma necessidade ao Laboratório de Projetos da Tecnologia & Fé.">
    <section className="split"><aside><h1>Conte o que você precisa.</h1><p>Cada proposta será analisada considerando seu contexto, viabilidade e disponibilidade de pessoas para colaborar. O envio não garante a realização do projeto.</p>{art('conversas')}</aside>
      <Fields url={LAB_FORM_URL} submit="Enviar necessidade" fields={[['organizacao', 'Nome da igreja ou organização'], ['responsavel', 'Nome da pessoa responsável'], ['email', 'E-mail', 'email'], ['whatsapp', 'WhatsApp', 'tel'], ['tipo', 'Tipo de organização', 'text', ['Igreja', 'Ministério', 'Missão', 'Organização cristã', 'Outro']], ['beneficiados', 'Quem será beneficiado?'], ['necessidade', 'Necessidade ou desafio', 'area'], ['ajuda', 'Tipo de ajuda ou competência imaginada', 'area'], ['extra', 'Informações adicionais', 'area', undefined, false]]} />
    </section>
  </Page>
);
