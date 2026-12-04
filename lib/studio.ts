export const studioName = 'Saif Web Studio';

export const seoTitle = 'Saif Web Studio | Desenvolvimento de sites em Paranaguá';

export const seoDescription = 'Estúdio de desenvolvimento web em Paranaguá, PR. Criamos sites personalizados, landing pages e cardápios digitais para empresas em todo o Brasil.';

export const instagramUrl = 'https://www.instagram.com/saifwebstudio/';

export const whatsAppNumber = '5543988613333';

export function whatsAppUrl(message: string) {
  return `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`;
}

export const contactUrl = whatsAppUrl('Olá, Saif Web Studio! Gostaria de conversar sobre um projeto de site.');

export const navigation = [
  { href: '#portfolio', label: 'Portfólio' },
  { href: '/experiencias', label: 'Experiências' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#processo', label: 'Processo' },
  { href: '#perguntas', label: 'FAQ' },
];

export const projectTypes = [
  'Site profissional',
  'Site institucional',
  'Cardápio digital',
  'Landing page',
  'Melhorias em um site existente',
  'Quero ajuda para decidir',
];

export function quoteMessage(values: FormData) {
  const field = (name: string) => String(values.get(name) ?? '').trim();
  const company = field('empresa');
  return [
    'Olá, Saif Web Studio! Gostaria de solicitar um orçamento.',
    '',
    `Nome: ${field('nome')}`,
    ...(company ? [`Empresa: ${company}`] : []),
    `Tipo de projeto: ${field('tipo')}`,
    `Sobre o projeto: ${field('projeto')}`,
  ].join('\n');
}
