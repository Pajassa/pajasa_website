import { BLOG_CATEGORIES, BLOG_CITIES } from '@/lib/blogTopics';
import { GUEST_HOUSE_CITIES, GUEST_HOUSE_HUB, guestHousePath } from '@/data/guestHouseCities';
import { unstable_cache } from 'next/cache';
import { fetchSitePages, transformBackendProperty, getApiBaseUrl, type BackendCity, type BackendProperty } from '@/lib/api';
import { listingsInLocation } from '@/lib/locationListings';
import { APARTMENT_TYPES, apartmentTypeBucket, locationTypePath } from '@/lib/utils';
import { SITE_NAME, sitemapOrigin } from '@/lib/site';
import { loadSitemapData } from '@/lib/sitemapData';
import { isGuestRecord } from '@/lib/uniqueTitles';

/** A page path ("/in/mumbai/") and its last change as an ISO date. Paths cache well; URLs would not. */
interface SitemapEntry {
  path: string;
  lastmod?: string;
}

const trimSlashes = (s: string) => s.replace(/^\/+|\/+$/g, '');
const noindex = (seo?: { is_robots_noindex?: string | null } | null) => seo?.is_robots_noindex === '1';
const toIso = (value?: string | null) => {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
};
// ISO dates compare correctly as strings
const latest = (dates: (string | undefined)[]) =>
  dates.reduce<string | undefined>((max, d) => (d && (!max || d > max) ? d : max), undefined);

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/main-sitemap.xsl"?>';

// The domain is part of the body, so a shared cache must not keep one copy for every domain
const xmlHeaders = { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache', Vary: 'Host, X-Forwarded-Host, X-Forwarded-Proto' };

/** The sitemaps in the index, in the order shown there */
export const SITEMAPS = ['post', 'page', 'estate_property', 'country', 'property_city', 'property_area', 'geo'] as const;
export type SitemapName = (typeof SITEMAPS)[number];

const sitemapPath = (name: SitemapName) => `/${name}-sitemap.xml`;

/** Runs `fn` over `items`, `limit` at a time */
async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i]);
    }
  }));
  return out;
}

const STATIC_PAGES = [
  '/',
  '/blog/',
  ...BLOG_CATEGORIES.map((c) => `/blog/category/${c.slug}/`),
  ...BLOG_CITIES.map((c) => `/blog/city/${c.slug}/`),
  '/services/',
  '/corporate/',
  '/about-us/',
  '/contact/',
  GUEST_HOUSE_HUB,
  ...GUEST_HOUSE_CITIES.map((c) => guestHousePath(c.slug)),
  '/terms-and-conditions/',
  '/privacy-policy/',
  '/cancellation-policy/',
  '/case-studies/',
  '/case-studies/corporate-accommodation-near-mumbai-airport/',
  '/services/fractional-investment/',
  '/services/airbnb-management/',
  '/services/online-rental-agreement/',
  '/terms-of-use/',
];

const propertyPath = (p: BackendProperty) =>
  p.source_uri ? `/${trimSlashes(p.source_uri)}/` : `/properties/${p.slug || p.id}/`;

/**
 * City or area pages plus their apartment-type pages (/in/mumbai/2-bhk/). Each location's
 * listings are matched exactly as its page does, so no empty type page is listed. A location's
 * date is that of its most recently updated listing.
 */
async function locationEntries(cities: BackendCity[], atLocation: (term: BackendCity) => Promise<BackendProperty[]>) {
  const terms = cities.filter(t => trimSlashes(t.custom_uri || '') && !noindex(t.seo));
  const listings = await mapLimit(terms, 8, async term => listingsInLocation(await atLocation(term), term));

  // Two location records can share one URL; the page shows only one of them, so list a type
  // for such a URL only when every record sharing it has that type.
  const typesPerUri = new Map<string, Set<string>>();
  terms.forEach((term, i) => {
    const uri = trimSlashes(term.custom_uri || '');
    const types = new Set(listings[i].map((p) => apartmentTypeBucket(transformBackendProperty(p))));
    const seen = typesPerUri.get(uri);
    typesPerUri.set(uri, seen ? new Set([...seen].filter((t) => types.has(t))) : types);
  });

  const city: SitemapEntry[] = [];
  const area: SitemapEntry[] = [];
  terms.forEach((term, i) => {
    const entries = term.taxonomy === 'listing-area' ? area : city;
    const uri = trimSlashes(term.custom_uri || '');
    const lastmod = latest(listings[i].map((p) => toIso(p.updated_at)));
    entries.push({ path: `/${uri}/`, lastmod });
    for (const type of APARTMENT_TYPES) {
      if (typesPerUri.get(uri)?.has(type)) entries.push({ path: locationTypePath(`/${uri}/`, type), lastmod });
    }
  });
  return { city, area };
}

/**
 * Country pages (/in/): a country code with no city page of its own shows every listing under
 * that prefix, so it is listed when it has listings.
 */
function countryEntries(properties: BackendProperty[], cities: BackendCity[]): SitemapEntry[] {
  const cityUris = new Set(cities.map(c => trimSlashes(c.custom_uri || '')));
  const codes = new Set<string>();
  for (const uri of [...cityUris, ...properties.filter(p => !noindex(p.seo)).map(p => p.source_uri || '')]) {
    const parts = trimSlashes(uri).toLowerCase().split('/');
    if (parts.length >= 2 && /^[a-z]{2}$/.test(parts[0]) && !cityUris.has(parts[0])) codes.add(parts[0]);
  }
  // Same prefix match as the public API's uri_prefix filter.
  return [...codes].sort().flatMap(cc => {
    const matches = properties.filter(p => p.source_uri?.startsWith(cc + '/'));
    return matches.length ? [{ path: `/${cc}/`, lastmod: latest(matches.map(p => toIso(p.updated_at))) }] : [];
  });
}

async function buildSnapshot() {
  const { properties, blogs, cities, atLocation } = await loadSitemapData();
  // Pages built in the dashboard. A failure only leaves them out, so the other sitemaps still work.
  const cmsPages = (await fetchSitePages(AbortSignal.timeout(15_000)).catch((error) => {
    console.error(JSON.stringify({ event: 'sitemap_pages_unavailable', error: error instanceof Error ? error.name : 'UnknownError' }));
    return [];
  })).filter((p) => !p.is_system && p.path && !noindex(p.seo));
  // Guest booking records copied from a listing are kept out of search (see isGuestRecord)
  const published = properties.filter(p => (!p.status || p.status === 'publish') && !noindex(p.seo) && !isGuestRecord(p));
  const located = published.filter(p => p.latitude != null && p.longitude != null);
  const newest = latest([...published.map(p => toIso(p.updated_at)), toIso(blogs[0]?.updated_at || blogs[0]?.created_at)]);
  const { city, area } = await locationEntries(cities, atLocation);
  const entries: Record<SitemapName, SitemapEntry[]> = {
    post: blogs.filter(b => !noindex(b.seo)).map(b => ({
      path: `/blog/${b.slug}/`, lastmod: toIso(b.updated_at || b.created_at),
    })),
    page: [
      ...STATIC_PAGES.map(path => ({ path, lastmod: path === '/' || path === '/blog/' ? newest : undefined })),
      ...cmsPages.map(p => ({ path: `/${trimSlashes(p.path)}/`, lastmod: toIso(p.updated_at) })),
    ],
    estate_property: published.map(p => ({ path: propertyPath(p), lastmod: toIso(p.updated_at) })),
    country: countryEntries(properties, cities),
    property_city: city,
    property_area: area,
    geo: located.length ? [{ path: '/locations.kml', lastmod: latest(located.map(p => toIso(p.updated_at))) }] : [],
  };

  // City archives resolve first when a city and an area share a URI.
  const seen = new Set<string>();
  for (const name of SITEMAPS) {
    // Preserve the original last record's date within each category.
    const unique = new Map(entries[name].map(entry => [entry.path, entry]));
    entries[name] = [...unique.values()].filter(({ path }) => {
      if (seen.has(path)) return false;
      seen.add(path);
      return true;
    });
  }
  const placemarks = located.map(p => ({
    title: p.title, address: p.address || undefined, path: propertyPath(p), latitude: p.latitude, longitude: p.longitude,
  }));
  return { entries, placemarks };
}

// Throw through the cache boundary. Next retains the previous snapshot on
// failed hourly refreshes. A cold or explicitly expired key must retry instead.
const getSnapshot = unstable_cache(buildSnapshot, ['sitemap-snapshot-v2', getApiBaseUrl()], {
  revalidate: 3600, tags: ['properties', 'cities', 'sitemaps', 'pages'],
});

async function snapshotOrError() {
  try {
    return await getSnapshot();
  } catch (error) {
    console.error(JSON.stringify({ event: 'sitemap_unavailable', error: error instanceof Error ? error.name : 'UnknownError' }));
    return new Response('Sitemap temporarily unavailable', {
      status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' },
    });
  }
}

const lastmodTag = (iso?: string) => (iso ? `<lastmod>${iso.replace(/\.\d{3}Z$/, '+00:00')}</lastmod>` : '');

/** One sitemap as an XML response, with URLs on the request's domain */
export async function sitemapResponse(name: SitemapName, request: Request): Promise<Response> {
  const snapshot = await snapshotOrError();
  if (snapshot instanceof Response) return snapshot;
  const origin = sitemapOrigin(request.headers);
  const entries = snapshot.entries[name];
  const body = entries.map((e) => `<url><loc>${escapeXml(origin + e.path)}</loc>${lastmodTag(e.lastmod)}</url>`).join('\n');
  return new Response(
    `${XML_HEAD}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: xmlHeaders },
  );
}

/** The sitemap index: every non-empty sitemap on the request's domain, dated by its newest entry */
export async function sitemapIndexResponse(request: Request): Promise<Response> {
  const snapshot = await snapshotOrError();
  if (snapshot instanceof Response) return snapshot;
  const origin = sitemapOrigin(request.headers);
  const all = SITEMAPS.map(name => ({ name, entries: snapshot.entries[name] }));
  const body = all
    .filter(({ entries }) => entries.length > 0)
    .map(({ name, entries }) =>
      `<sitemap><loc>${escapeXml(origin + sitemapPath(name))}</loc>${lastmodTag(latest(entries.map((e) => e.lastmod)))}</sitemap>`)
    .join('\n');
  return new Response(
    `${XML_HEAD}\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`,
    { headers: xmlHeaders },
  );
}

/** KML with a placemark for every property that has coordinates (listed in the geo sitemap) */
export async function locationsKmlResponse(request: Request): Promise<Response> {
  const snapshot = await snapshotOrError();
  if (snapshot instanceof Response) return snapshot;
  const origin = sitemapOrigin(request.headers);
  const marks = snapshot.placemarks.map((p) => [
    '<Placemark>',
    `<name>${escapeXml(p.title)}</name>`,
    p.address ? `<address>${escapeXml(p.address)}</address>` : '',
    `<atom:link href="${escapeXml(origin + p.path)}"/>`,
    `<Point><coordinates>${p.longitude},${p.latitude}</coordinates></Point>`,
    '</Placemark>',
  ].filter(Boolean).join('')).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2" xmlns:atom="http://www.w3.org/2005/Atom">\n<Document>\n<name>${escapeXml(SITE_NAME)}</name>\n<atom:link href="${escapeXml(`${origin}/`)}"/>\n${marks}\n</Document>\n</kml>\n`,
    { headers: { ...xmlHeaders, 'Content-Type': 'application/vnd.google-earth.kml+xml; charset=utf-8' } },
  );
}
