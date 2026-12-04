import type { MetadataRoute } from 'next';
import { getSiteOrigin, isIndexable } from '../lib/deployment';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  return origin && isIndexable() ? [
    { url: origin + '/' },
    { url: origin + '/experiencias' },
  ] : [];
}
