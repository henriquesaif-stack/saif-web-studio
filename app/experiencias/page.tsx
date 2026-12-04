import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Brand } from '../../components/brand';
import { Header } from '../../components/header';
import { getSiteOrigin } from '../../lib/deployment';
import { portfolioProjects } from '../../lib/portfolio';
import { studioName } from '../../lib/studio';

const title = 'Experiências web interativas | Saif Web Studio';
const description = 'Conheça Entre Camadas, projeto autoral da Saif Web Studio com três cenas de confeitaria animadas pela rolagem.';

export function generateMetadata(): Metadata {
  const origin = getSiteOrigin();
  const url = origin ? origin + '/experiencias' : undefined;
  const image = origin ? origin + '/entre-camadas-desktop.webp' : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: studioName,
      locale: 'pt_BR',
      type: 'website',
      images: image ? [{ url: image, width: 1250, height: 781, alt: 'Entre Camadas, experiência web da Saif Web Studio' }] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description, images: image ? [image] : undefined },
  };
}

const scenes = [
  { title: 'A ganache', description: 'A cobertura escorre pela borda do bolo conforme você rola.' },
  { title: 'O primeiro corte', description: 'A câmera se aproxima e a fatia desliza para revelar o recheio.' },
  { title: 'A embalagem', description: 'A caixa revela o bolo inteiro, pronto para presentear.' },
];

export default function ExperiencesPage() {
  const featured = portfolioProjects.find(project => project.id === 'entre-camadas');
  if (!featured) notFound();

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header activePage="/experiencias" />
      <main id="conteudo" tabIndex={-1}>
        <section className="border-b border-[#232d49] bg-[radial-gradient(ellipse_at_78%_25%,#1b2750,transparent_69%)]">
          <div className="container grid items-center gap-8 py-12 min-[900px]:grid-cols-[minmax(0,0.77fr)_minmax(0,1.23fr)] min-[900px]:gap-12 min-[900px]:py-20">
            <div>
              <p className="eyebrow">Experiências web interativas</p>
              <h1 id="experiencia-title" className="mt-4 text-[clamp(3.35rem,7vw,7rem)] leading-[.93] tracking-[-.07em] [font-family:var(--font-display)] font-bold">
                {featured.title}
              </h1>
              <p className="mt-5 text-xl font-semibold text-[#d6deff]">Uma confeitaria em movimento.</p>
              <p className="hero-description mt-3">
                Nosso novo projeto autoral transforma a rolagem em três cenas que mostram um bolo de cacau, da ganache à embalagem.
              </p>
              <a className="button button-primary mt-7" href={featured.url} target="_blank" rel="noopener noreferrer">
                Explorar a experiência <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <figure className="overflow-hidden rounded-xl border border-[#52618b] bg-[#21130f] shadow-[0_1.25rem_3.5rem_#040710b0]">
              <Image {...featured.desktop} className="h-auto w-full" loading="eager" fetchPriority="high"
                sizes="(max-width: 899px) 92vw, (max-width: 1280px) 57vw, 720px" />
            </figure>
          </div>
        </section>

        <section className="section" aria-labelledby="cenas-title">
          <div className="container">
            <div className="section-header">
              <h2 id="cenas-title">O que a rolagem revela.</h2>
            </div>
            <ul className="grid gap-6 min-[680px]:grid-cols-3" role="list">
              {scenes.map(scene => (
                <li key={scene.title} className="border-t border-[#576997] pt-4">
                  <h3 className="text-xl font-bold [font-family:var(--font-display)]">{scene.title}</h3>
                  <p className="mt-2 text-[#aab4cd]">{scene.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <Brand href="/#inicio" />
          <nav aria-label="Navegação do rodapé"><a href="/#portfolio">Ver todos os projetos</a></nav>
          <span>© {new Date().getUTCFullYear()} {studioName}</span>
        </div>
      </footer>
    </>
  );
}
