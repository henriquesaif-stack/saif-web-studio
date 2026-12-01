import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './globals.css';
import { getSiteOrigin, isIndexable } from '../lib/deployment';
import { seoDescription, seoTitle, studioName } from '../lib/studio';

export function generateMetadata(): Metadata {
  const origin = getSiteOrigin();
  const canonical = origin ? `${origin}/` : undefined;
  const image = origin ? `${origin}/og-saif.jpg` : undefined;

  return {
    title: seoTitle,
    description: seoDescription,
    applicationName: studioName,
    metadataBase: origin ? new URL(origin) : undefined,
    alternates: canonical ? { canonical } : undefined,
    robots: { index: isIndexable(), follow: isIndexable(), googleBot: { index: isIndexable(), follow: isIndexable(), 'max-image-preview': 'large' } },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      siteName: studioName,
      type: 'website',
      locale: 'pt_BR',
      url: canonical,
      images: image ? [{ url: image, width: 1200, height: 630, alt: 'Saif Web Studio, estúdio de desenvolvimento web' }] : undefined,
    },
    twitter: { card: 'summary_large_image', title: seoTitle, description: seoDescription, images: image ? [image] : undefined },
    category: 'Desenvolvimento web',
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
