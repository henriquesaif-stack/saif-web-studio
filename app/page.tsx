import Image from 'next/image';
import {
  BadgeCheck, Camera, ChevronDown, CircleHelp, CodeXml, ExternalLink, Globe2,
  LayoutTemplate, MapPin, MessageCircle, Monitor, Search, Settings2, Smartphone,
  Target, Utensils, Waypoints,
} from 'lucide-react';
import { Brand } from '../components/brand';
import { Header } from '../components/header';
import { QuoteForm } from '../components/quote-form';
import { Reveal } from '../components/reveal';
import { getSiteOrigin } from '../lib/deployment';
import { portfolioProjects } from '../lib/portfolio';
import { contactUrl, instagramUrl, navigation, seoDescription, studioName, whatsAppNumber } from '../lib/studio';
import { ProjectWalkthrough } from './project-walkthrough';

const services = [
  { icon: CodeXml, title: 'Sites profissionais', description: 'Projetos sob medida para negócios que precisam apresentar o que fazem e facilitar o contato com clientes.' },
  { icon: Monitor, title: 'Sites institucionais', description: 'Um espaço para reunir a história da empresa, seus serviços e as informações que o cliente procura.' },
  { icon: Utensils, title: 'Cardápios digitais', description: 'Produtos, categorias e informações de pedido em um cardápio fácil de consultar pelo celular.' },
  { icon: LayoutTemplate, title: 'Landing pages', description: 'Páginas focadas em uma campanha, um lançamento ou um serviço específico, com uma ação clara.' },
  { icon: MessageCircle, title: 'Integração com WhatsApp', description: 'Botões de conversa e formulários que preparam mensagens para orçamento ou pedido.' },
  { icon: Globe2, title: 'Domínio e hospedagem', description: 'Orientação na escolha e configuração do endereço do site e do ambiente de publicação.' },
  { icon: Search, title: 'Otimização para o Google', description: 'Estrutura técnica, metadados e mapa do site para facilitar a leitura pelos buscadores.' },
  { icon: Settings2, title: 'Manutenção', description: 'Atualizações e ajustes após a publicação, conforme o pacote de suporte contratado.' },
];

const strengths = [
  { icon: LayoutTemplate, title: 'Design personalizado', description: 'A identidade da sua empresa orienta as cores, a tipografia e a composição das páginas.' },
  { icon: Waypoints, title: 'Navegação profissional', description: 'Informações organizadas para o visitante encontrar o que procura e saber como avançar.' },
  { icon: Smartphone, title: 'Compatível com celulares', description: 'Layouts e interações pensados também para telas pequenas.' },
  { icon: MessageCircle, title: 'Atendimento personalizado', description: 'As decisões de conteúdo, escopo e publicação são alinhadas com você.' },
  { icon: Target, title: 'Visibilidade e contato', description: 'SEO técnico e canais de contato acessíveis nos pontos certos da página.' },
];

const steps = [
  { title: 'Conversa inicial', description: 'Entendemos o negócio, o público e o que o site precisa fazer.' },
  { title: 'Planejamento', description: 'Definimos as páginas, as funcionalidades e o escopo do orçamento.' },
  { title: 'Desenvolvimento', description: 'Criamos o visual e construímos o site para diferentes telas.' },
  { title: 'Sua aprovação', description: 'Você revisa a versão de teste e alinhamos os ajustes previstos.' },
  { title: 'Publicação', description: 'Configuramos a hospedagem, o domínio e os detalhes da estreia.' },
];

const questions = [
  { question: 'Quanto custa um site?', answer: 'O investimento depende da quantidade de páginas, do conteúdo e dos recursos que seu projeto pede. Depois da conversa inicial, você recebe um orçamento com o escopo e as condições combinadas.' },
  { question: 'Qual é o prazo de desenvolvimento?', answer: 'O cronograma considera a complexidade do site, a disponibilidade dos materiais e as etapas de revisão. O prazo é alinhado no orçamento.' },
  { question: 'Como funciona a hospedagem?', answer: 'A hospedagem é o serviço que mantém o site acessível na internet. Podemos orientar a contratação e configurar a publicação. Custos recorrentes e responsabilidades são detalhados na proposta.' },
  { question: 'Posso solicitar alterações?', answer: 'Sim. Você revisa o site antes da publicação e pode solicitar os ajustes previstos na proposta. Para atualizações depois da entrega, a manutenção pode ser contratada à parte.' },
  { question: 'Meu site poderá aparecer no Google?', answer: 'Sim. Preparamos a estrutura técnica, os metadados e o sitemap para que os buscadores possam encontrar o site. A inclusão e a posição nos resultados seguem os critérios do Google.' },
];

type PortfolioProject = (typeof portfolioProjects)[number];

function ProjectMockup({ desktop, mobile }: Pick<PortfolioProject, 'desktop' | 'mobile'>) {
  return (
    <figure className="project-visual">
      <div className="project-grid" aria-hidden="true" />
      <div className="computer">
        <div className="computer-display">
          <Image {...desktop} sizes="(max-width: 680px) 84vw, (max-width: 1000px) 66vw, 575px" />
        </div>
        <div className="computer-base" aria-hidden="true" />
      </div>
      <div className="phone">
        <div className="phone-display">
          <Image {...mobile} sizes="(max-width: 680px) 23vw, 144px" />
        </div>
      </div>
    </figure>
  );
}

function ProjectCard({ project }: { project: PortfolioProject }) {
  const titleId = `project-${project.id}-title`;
  const LabelIcon = project.labelIcon;

  return (
    <article className="project" data-reveal aria-labelledby={titleId}>
      <ProjectMockup desktop={project.desktop} mobile={project.mobile} />
      <div className="project-copy">
        <p className="project-location"><LabelIcon size={16} aria-hidden="true" /> {project.label}</p>
        <h3 id={titleId}>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="project-features" role="list">
          {project.features.map(feature => (
            <li key={feature}><BadgeCheck size={18} aria-hidden="true" /> {feature}</li>
          ))}
        </ul>
        <a className="button button-outline project-link" href={project.url} target="_blank" rel="noopener noreferrer">
          {project.linkLabel} <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  const origin = getSiteOrigin();
  const business = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    ...(origin ? { '@id': `${origin}/#studio`, url: `${origin}/`, image: `${origin}/og-saif.jpg`, logo: `${origin}/icon.png` } : {}),
    name: studioName,
    description: seoDescription,
    address: { '@type': 'PostalAddress', addressLocality: 'Paranaguá', addressRegion: 'PR', addressCountry: 'BR' },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    contactPoint: { '@type': 'ContactPoint', telephone: `+${whatsAppNumber}`, contactType: 'Orçamentos', availableLanguage: 'Português' },
    sameAs: [instagramUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de desenvolvimento web',
      itemListElement: services.map(service => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: service.title, description: service.description } })),
    },
  };

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <section className="hero" id="inicio" tabIndex={-1} aria-labelledby="hero-title">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><span aria-hidden="true" /> Estúdio de desenvolvimento web</p>
              <h1 id="hero-title">Transformamos negócios em <em>experiências digitais.</em></h1>
              <p className="hero-description">Criamos sites sob medida para empresas que querem apresentar seus serviços, receber pedidos e facilitar o contato pelo WhatsApp.</p>
              <div className="hero-actions flex flex-wrap items-center gap-3">
                <a className="button button-primary" href="#contato">Solicitar orçamento</a>
                <a className="button button-outline" href="#portfolio">Conhecer projetos</a>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <Image src="/studio-ribbon.webp" alt="" width={1024} height={1024} fetchPriority="high" loading="eager" sizes="(max-width: 840px) 92vw, (max-width: 1200px) 46vw, 525px" />
            </div>
          </div>
        </section>

        <section className="section portfolio-section" id="portfolio" tabIndex={-1} aria-labelledby="portfolio-title">
          <div className="container">
            <div className="section-header" data-reveal>
              <p className="eyebrow">Portfólio</p>
              <h2 id="portfolio-title">Projetos em destaque.</h2>
            </div>
            <div className="portfolio-projects">
              {portfolioProjects.map(project => (
                <div key={project.id}>
                  <ProjectCard project={project} />
                  {project.id === 'doce-marias' && <ProjectWalkthrough />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section services-section" id="servicos" tabIndex={-1} aria-labelledby="services-title">
          <div className="container">
            <div className="section-header section-header-inline" data-reveal>
              <div>
                <p className="eyebrow">Serviços</p>
                <h2 id="services-title">Seu site, do primeiro<br className="desktop-break" /> plano à publicação.</h2>
              </div>
              <p>Da página de uma campanha ao site completo da sua empresa, cada projeto parte do que as pessoas precisam encontrar e fazer.</p>
            </div>
            <ul className="service-grid" role="list" data-reveal>
              {services.map(({ icon: Icon, title, description }) => (
                <li className="service" key={title}>
                  <span className="service-icon"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section studio-section" id="diferenciais" tabIndex={-1} aria-labelledby="studio-title">
          <div className="container studio-inner">
            <div className="section-header" data-reveal>
              <p className="eyebrow">Por que a Saif</p>
              <h2 id="studio-title">Um site pensado para o seu negócio.</h2>
              <p>Aqui na Saif, começamos perguntando o que seu cliente precisa fazer no site. Essa resposta orienta o conteúdo, o design e as funcionalidades.</p>
            </div>
            <ul className="strengths" role="list" data-reveal>
              {strengths.map(({ icon: Icon, title, description }) => (
                <li key={title}>
                  <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section process-section" id="processo" tabIndex={-1} aria-labelledby="process-title">
          <div className="container">
            <div className="section-header" data-reveal>
              <p className="eyebrow">Processo</p>
              <h2 id="process-title">Da conversa ao site no ar.</h2>
            </div>
            <ol className="steps" role="list" data-reveal>
              {steps.map(({ title, description }, index) => (
                <li key={title}>
                  <span className="step-position" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section faq-section" id="perguntas" tabIndex={-1} aria-labelledby="faq-title">
          <div className="container faq-inner">
            <div className="section-header" data-reveal>
              <p className="eyebrow">FAQ</p>
              <h2 id="faq-title">Perguntas frequentes.</h2>
              <a className="faq-contact" href={contactUrl} target="_blank" rel="noopener noreferrer"><CircleHelp size={18} aria-hidden="true" /> Tenho outra pergunta</a>
            </div>
            <div className="faq-list" data-reveal>
              {questions.map(({ question, answer }) => (
                <details name="saif-faq" key={question}>
                  <summary>{question} <ChevronDown size={20} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contato" tabIndex={-1} aria-labelledby="contact-title">
          <div className="container contact-card">
            <div className="contact-content">
              <p className="eyebrow">Contato</p>
              <h2 id="contact-title">Vamos falar sobre seu projeto?</h2>
              <p>Conte o que sua empresa precisa. A conversa ajuda a definir o escopo e preparar um orçamento para você.</p>
              <div className="delivery">
                <h3>O que a entrega pode incluir</h3>
                <ul role="list">
                  <li><BadgeCheck size={16} aria-hidden="true" /> Site publicado e adaptado a celulares</li>
                  <li><BadgeCheck size={16} aria-hidden="true" /> Configuração do domínio e da hospedagem</li>
                  <li><BadgeCheck size={16} aria-hidden="true" /> Orientação para futuras atualizações</li>
                </ul>
              </div>
              <ul className="contact-links" role="list">
                <li><a href={contactUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true" /> Conversar no WhatsApp</a></li>
                <li><a href={instagramUrl} target="_blank" rel="noopener noreferrer"><Camera size={20} aria-hidden="true" /> @saifwebstudio</a></li>
                <li><MapPin size={20} aria-hidden="true" /> Paranaguá, PR · Atendimento em todo o Brasil</li>
              </ul>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Brand />
          <nav aria-label="Navegação do rodapé">
            {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <span>© {new Date().getUTCFullYear()} Saif Web Studio</span>
        </div>
      </footer>

      <a className="floating-whatsapp" href={contactUrl} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Saif Web Studio no WhatsApp" title="WhatsApp">
        <MessageCircle size={24} aria-hidden="true" />
      </a>
      <Reveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }} />
    </>
  );
}
