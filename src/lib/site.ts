/**
 * The site's public address. Canonicals, the sitemap, robots.txt and structured data
 * all use it, so moving to another domain is one setting: NEXT_PUBLIC_SITE_URL.
 * Defaults to the original WordPress domain, whose URLs this site keeps.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.pajasaapartments.com').replace(/\/+$/, '');

export const SITE_NAME = 'PAJASA Service Apartments';

/** Absolute URL for a site path ("/in/mumbai/" -> "https://…/in/mumbai/"). */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

// Hosts the imported WordPress SEO data points at. Their URLs are moved onto SITE_URL.
const SOURCE_HOSTS = /^https?:\/\/(?:www\.)?pajasaapartments\.com(?=\/|$)/i;

/** Moves an absolute URL from the old WordPress host onto SITE_URL; other URLs are unchanged. */
export function onSiteHost(url: string): string {
  return url.replace(SOURCE_HOSTS, SITE_URL);
}

/**
 * A page URL on this site in its served form: current host and a trailing slash
 * (the site uses trailingSlash, so "/in/mumbai" only redirects to "/in/mumbai/").
 * Files ("/locations.kml") and URLs with a query string are left as they are.
 */
export function canonicalUrl(url: string): string {
  const moved = onSiteHost(url);
  if (!moved.startsWith(SITE_URL)) return moved;
  if (moved === SITE_URL) return `${SITE_URL}/`;
  // Last path segment without a dot (not a file) and no query: add the slash
  return moved.replace(/^([^?#]*\/)([^/?#.]+)$/, '$1$2/');
}
