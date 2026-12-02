import { Building2, MapPin } from 'lucide-react';

export const portfolioProjects = [
  {
    id: 'doce-marias',
    title: 'Doce Marias',
    label: 'Paranaguá, PR',
    labelIcon: MapPin,
    description: 'Desenvolvemos o site da confeitaria para apresentar sua história, facilitar a consulta ao cardápio e organizar encomendas pelo WhatsApp.',
    features: [
      'Cardápio com filtros e carrinho',
      'Encomendas pelo WhatsApp',
      'Galeria, mapa e horários da loja',
      'Layout responsivo e SEO técnico',
    ],
    url: 'https://www.docemarias.com.br/',
    linkLabel: 'Visitar projeto',
    desktop: {
      src: '/doce-desktop.webp',
      alt: 'Página inicial da Doce Marias no computador, com a marca e cafés em destaque',
      width: 1350,
      height: 900,
    },
    mobile: {
      src: '/doce-mobile.webp',
      alt: 'Captura da página inicial da Doce Marias no celular',
      width: 374,
      height: 844,
    },
  },
  {
    id: 'casa-certa',
    title: 'Casa Certa',
    label: 'Imobiliário · Projeto conceito',
    labelIcon: Building2,
    description: 'Site conceito da Chave Certa Imóveis, com um catálogo de casas, apartamentos e terrenos para compra ou aluguel.',
    features: [
      'Filtros por tipo de imóvel e finalidade',
      'Anúncios com fotos, preços e metragem',
      'Links de interesse com mensagem pronta para o WhatsApp',
    ],
    url: 'https://casacerta-lttb.vercel.app/',
    linkLabel: 'Visitar site',
    desktop: {
      src: '/casa-certa-desktop.webp',
      alt: 'Página inicial da Chave Certa Imóveis no computador, com uma casa em destaque e filtros de busca',
      width: 1250,
      height: 781,
    },
    mobile: {
      src: '/casa-certa-mobile.webp',
      alt: 'Página inicial da Chave Certa Imóveis no celular, com acesso ao catálogo e à busca',
      width: 360,
      height: 750,
    },
  },
];
