import { Button } from './Button';
import { Img } from './Img';
import { communities } from '../config';
import '../styles/invite.css';

/** Convite final reutilizável das páginas individuais das Comunidades IDE. Leva ao fluxo de participação já existente. */
export function CommunityInvite({ community }: { community?: string }) {
  return (
    <section className="cinvite">
      <div className="cinvite-panel">
        <i className="ci-blob ci-b1" aria-hidden="true" /><i className="ci-blob ci-b2" aria-hidden="true" />
        <div className="ci-mascots">
          {[communities[0], communities[1], communities[2]].map(c => <Img key={c.slug} src={`/images/mascots/${c.slug}.webp`} alt={c.alt} />)}
        </div>
        <div className="ci-copy">
          <h2>Diferentes dons.<br />A mesma vontade de servir.</h2>
          <p>Você não precisa ter todas as respostas, dominar uma ferramenta ou saber exatamente por onde começar. Existe espaço para aprender, compartilhar e caminhar junto.</p>
          <Button to={community ? `/participar?comunidade=${community}` : '/participar'} variant="light" arrow>Quero fazer parte</Button>
        </div>
      </div>
    </section>
  );
}
