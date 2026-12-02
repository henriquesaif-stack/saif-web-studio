'use client';

import Image from 'next/image';
import { useState } from 'react';

const stages = [
  {
    id: 'cardapio',
    title: 'Consulte o cardápio',
    description: 'Veja as fotos dos produtos e filtre por doces, salgados ou presentes.',
    image: '/doce-case-cardapio.webp',
    alt: 'Cardápio da Doce Marias no celular, com filtros de categoria e uma torta de pistache em destaque.',
  },
  {
    id: 'itens',
    title: 'Escolha os itens',
    description: 'Adicione o que deseja consultar. O carrinho reúne os itens e suas quantidades.',
    image: '/doce-case-itens.webp',
    alt: 'Cartão do morango cravejado com o botão Adicionar e o contador do carrinho marcando um item.',
  },
  {
    id: 'whatsapp',
    title: 'Consulte pelo WhatsApp',
    description: 'Revise os itens no carrinho e abra uma mensagem pronta para consultar valores e disponibilidade com a loja.',
    image: '/doce-case-whatsapp.webp',
    alt: 'Carrinho com morango cravejado, campo para detalhes da encomenda e botão Consultar pelo WhatsApp.',
  },
] as const;

export function ProjectWalkthrough() {
  const [active, setActive] = useState(0);

  return (
    <section className="case-walkthrough" aria-labelledby="case-flow-title">
      <div className="case-walkthrough-copy">
        <h3 id="case-flow-title">Como funciona no celular</h3>
        <ol className="case-stages" aria-label="Etapas da encomenda">
          {stages.map((stage, index) => (
            <li key={stage.id}>
              <button type="button" className="case-stage" aria-pressed={active === index} aria-controls={`case-screen-${stage.id}`} onClick={() => setActive(index)}>
                <span className="case-stage-index" aria-hidden="true">0{index + 1}</span>
                <span className="case-stage-text">
                  <strong>{stage.title}</strong>
                  <span>{stage.description}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="case-walkthrough-screens">
        {stages.map((stage, index) => (
          <figure className="case-screen" id={`case-screen-${stage.id}`} hidden={active !== index} key={stage.id}>
            <Image src={stage.image} alt={stage.alt} width={624} height={1040} sizes="(max-width: 560px) 220px, 254px" />
            <figcaption>{index + 1} de {stages.length} · {stage.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
