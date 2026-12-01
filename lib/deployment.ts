export function getSiteOrigin() {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const address = process.env.SITE_URL?.trim() || (vercelHost ? `https://${vercelHost}` : '');
  if (!address) return undefined;

  try {
    const url = new URL(address);
    if (url.protocol === 'https:' && !url.port && !url.username && !url.password &&
        url.pathname === '/' && !url.search && !url.hash &&
        url.hostname !== 'localhost' && !url.hostname.endsWith('.localhost')) {
      return url.origin;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function isIndexable() {
  return process.env.VERCEL_ENV !== 'preview' && Boolean(getSiteOrigin());
}
