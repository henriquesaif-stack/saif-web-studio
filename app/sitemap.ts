import type { MetadataRoute } from 'next';
import { getSiteOrigin, isIndexable } from '../lib/deployment';

export default function sitemap(): MetadataRoute.Sitemap {
  return isIndexable() ? [{ url: `${getSiteOrigin()}/` }] : [];
}
