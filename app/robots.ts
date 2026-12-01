import type { MetadataRoute } from 'next';
import { getSiteOrigin, isIndexable } from '../lib/deployment';

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${getSiteOrigin()}/sitemap.xml` };
}
