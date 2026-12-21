/**
 * The site's public address for canonicals and structured data.
 * Defaults to the original WordPress domain, whose URLs this site keeps.
 */
export const PRODUCTION_ORIGIN = 'https://www.pajasaapartments.com';
const TEST_ORIGIN = 'https://pajasa.pajasa.com';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_ORIGIN).replace(/\/+$/, '');

export const SITE_NAME = 'PAJASA Service Apartments';

/**
 * Search engines and AI crawlers may index the site only when SITE_INDEXABLE=true.
 * Any other value (or none) blocks crawling everywhere: robots.txt disallows all,
 * every page says noindex, and every response carries an X-Robots-Tag header.
 * Test and preview servers stay out of Google; set it to true only on the live domain.
 * Read at build time, so rebuild after changing it.
 */
export const SITE_INDEXABLE = process.env.SITE_INDEXABLE === 'true' && SITE_URL === PRODUCTION_ORIGIN;

// Testing currently keeps production canonicals. Allow its exact HTTPS origin only
// on a blocked build. Proxy headers must never switch an indexable build to testing.
export function sitemapOrigin(headers: Headers): string {
  if (SITE_INDEXABLE) return PRODUCTION_ORIGIN;
  if (SITE_URL === TEST_ORIGIN) return TEST_ORIGIN;
  const host = headers.get('host')?.toLowerCase();
  const forwarded = headers.get('x-forwarded-host')?.toLowerCase();
  const protocol = headers.get('x-forwarded-proto')?.toLowerCase();
  if (host && `https://${host}` === TEST_ORIGIN) return TEST_ORIGIN;
  if ((!host || /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) &&
      protocol === 'https' && `https://${forwarded}` === TEST_ORIGIN) return TEST_ORIGIN;
  return PRODUCTION_ORIGIN;
}

/** robots metadata for every page while the site is not indexable */
export const BLOCKED_ROBOTS = { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } };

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
