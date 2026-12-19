import { fetchBlogs, fetchCities, fetchProperties, transformBackendProperty, type BackendCity, type BackendProperty } from '@/lib/api';
import { listingsInLocation } from '@/lib/locationListings';
import { APARTMENT_TYPES, apartmentTypeBucket, locationTypePath } from '@/lib/utils';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

/**
 * Yoast-style XML sitemaps, as on the original WordPress site: /sitemap_index.xml lists one
 * sitemap per content type (pages, posts, properties, countries, cities, areas, geo).
 * Every list is built from the live data, so new or unpublished content shows up or drops out
 * on its own. A browser shows them as a table through /main-sitemap.xsl.
 */

export interface SitemapEntry {
  url: string;
  lastModified?: Date;
}

const trimSlashes = (s: string) => s.replace(/^\/+|\/+$/g, '');
const noindex = (seo?: { is_robots_noindex?: string | null } | null) => seo?.is_robots_noindex === '1';
const toDate = (value?: string | null) => {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
};
const latest = (dates: (Date | undefined)[]) =>
  dates.reduce<Date | undefined>((max, d) => (d && (!max || d > max) ? d : max), undefined);

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/main-sitemap.xsl"?>';

const xmlHeaders = { 'Content-Type': 'application/xml; charset=utf-8' };

/** The sitemaps in the index, in the order shown there */
export const SITEMAPS = ['post', 'page', 'estate_property', 'country', 'property_city', 'property_area', 'geo'] as const;
export type SitemapName = (typeof SITEMAPS)[number];

export const sitemapPath = (name: SitemapName) => `/${name}-sitemap.xml`;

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
  '/services/',
  '/corporate/',
  '/about-us/',
  '/contact/',
  '/terms-and-conditions/',
  '/terms-of-use/',
];

async function publishedProperties(): Promise<BackendProperty[]> {
  const res = await fetchProperties({ limit: 1000, sort_by: 'source_order', revalidateSeconds: 3600 }).catch(() => ({ items: [] as BackendProperty[] }));
  return res.items.filter((p) => (!p.status || p.status === 'publish') && !noindex(p.seo));
}

const propertyPath = (p: BackendProperty) =>
  p.source_uri ? `/${trimSlashes(p.source_uri)}/` : `/properties/${p.slug || p.id}/`;

async function pageEntries(): Promise<SitemapEntry[]> {
  // Pages have no stored dates; the home page and blog index change with the latest content
  const [properties, blogs] = await Promise.all([
    publishedProperties(),
    fetchBlogs({ limit: 1 }).catch(() => ({ items: [] })),
  ]);
  const newest = latest([...properties.map((p) => toDate(p.updated_at)), ...blogs.items.map((b) => toDate(b.updated_at || b.created_at))]);
  return STATIC_PAGES.map((path) => ({ url: absoluteUrl(path), lastModified: path === '/' || path === '/blog/' ? newest : undefined }));
}

async function postEntries(): Promise<SitemapEntry[]> {
  const blogs = await fetchBlogs({ limit: 500 }).catch(() => ({ items: [] }));
  return blogs.items
    .filter((b) => !noindex(b.seo))
    .map((b) => ({ url: absoluteUrl(`/blog/${b.slug}/`), lastModified: toDate(b.updated_at || b.created_at) }));
}

async function propertyEntries(): Promise<SitemapEntry[]> {
  return (await publishedProperties()).map((p) => ({ url: absoluteUrl(propertyPath(p)), lastModified: toDate(p.updated_at) }));
}

/**
 * City or area pages plus their apartment-type pages (/in/mumbai/2-bhk/). Each location's
 * listings are matched exactly as its page does, so no empty type page is listed. A location's
 * date is that of its most recently updated listing.
 */
async function locationEntries(taxonomy: BackendCity['taxonomy']): Promise<SitemapEntry[]> {
  const cities = await fetchCities({ limit: 2000 }).catch(() => ({ items: [] as BackendCity[] }));
  const terms = cities.items.filter((t) => trimSlashes(t.custom_uri || '') && !noindex(t.seo));
  const listings = await mapLimit(terms, 8, async (term) => {
    const res = await fetchProperties({ city_id: term.id, limit: 1000, sort_by: 'source_order', include_children: true, revalidateSeconds: 3600 })
      .catch(() => ({ items: [] as BackendProperty[] }));
    return listingsInLocation(res.items, term);
  });

  // Two location records can share one URL; the page shows only one of them, so list a type
  // for such a URL only when every record sharing it has that type.
  const typesPerUri = new Map<string, Set<string>>();
  terms.forEach((term, i) => {
    const uri = trimSlashes(term.custom_uri || '');
    const types = new Set(listings[i].map((p) => apartmentTypeBucket(transformBackendProperty(p))));
    const seen = typesPerUri.get(uri);
    typesPerUri.set(uri, seen ? new Set([...seen].filter((t) => types.has(t))) : types);
  });

  const entries: SitemapEntry[] = [];
  terms.forEach((term, i) => {
    if ((term.taxonomy || 'listing-city') !== taxonomy) return;
    const uri = trimSlashes(term.custom_uri || '');
    const lastModified = latest(listings[i].map((p) => toDate(p.updated_at)));
    entries.push({ url: absoluteUrl(`/${uri}/`), lastModified });
    for (const type of APARTMENT_TYPES) {
      if (typesPerUri.get(uri)?.has(type)) entries.push({ url: absoluteUrl(locationTypePath(`/${uri}/`, type)), lastModified });
    }
  });
  return entries;
}

/**
 * Country pages (/in/): a country code with no city page of its own shows every listing under
 * that prefix, so it is listed when it has listings.
 */
async function countryEntries(): Promise<SitemapEntry[]> {
  const [properties, cities] = await Promise.all([
    publishedProperties(),
    fetchCities({ limit: 2000 }).catch(() => ({ items: [] as BackendCity[] })),
  ]);
  const cityUris = new Set(cities.items.map((c) => trimSlashes(c.custom_uri || '')));
  const codes = new Set<string>();
  for (const uri of [...cities.items.map((c) => c.custom_uri || ''), ...properties.map((p) => p.source_uri || '')]) {
    const parts = trimSlashes(uri).toLowerCase().split('/');
    if (parts.length >= 2 && /^[a-z]{2}$/.test(parts[0])) codes.add(parts[0]);
  }
  const entries = await mapLimit<string, SitemapEntry | null>([...codes].filter((cc) => !cityUris.has(cc)).sort(), 4, async (cc) => {
    const res = await fetchProperties({ uri_prefix: cc, limit: 1000, sort_by: 'source_order', revalidateSeconds: 3600 }).catch(() => null);
    if (!res || res.total === 0) return null;
    return { url: absoluteUrl(`/${cc}/`), lastModified: latest(res.items.map((p) => toDate(p.updated_at))) };
  });
  return entries.filter((e): e is SitemapEntry => e !== null);
}

/** The geo sitemap lists the KML file with every property's location */
async function geoEntries(): Promise<SitemapEntry[]> {
  const located = (await publishedProperties()).filter((p) => p.latitude != null && p.longitude != null);
  if (!located.length) return [];
  return [{ url: absoluteUrl('/locations.kml'), lastModified: latest(located.map((p) => toDate(p.updated_at))) }];
}

export async function sitemapEntries(name: SitemapName): Promise<SitemapEntry[]> {
  let entries: SitemapEntry[];
  switch (name) {
    case 'page': entries = await pageEntries(); break;
    case 'post': entries = await postEntries(); break;
    case 'estate_property': entries = await propertyEntries(); break;
    case 'country': entries = await countryEntries(); break;
    case 'property_city': entries = await locationEntries('listing-city'); break;
    case 'property_area': entries = await locationEntries('listing-area'); break;
    case 'geo': entries = await geoEntries(); break;
  }
  // The same page can be reached through two records (e.g. a property under two URIs)
  return [...new Map(entries.map((e) => [e.url, e])).values()];
}

const lastmod = (d?: Date) => (d ? `<lastmod>${d.toISOString().replace(/\.\d{3}Z$/, '+00:00')}</lastmod>` : '');

/** One sitemap as an XML response */
export async function sitemapResponse(name: SitemapName): Promise<Response> {
  const entries = await sitemapEntries(name);
  const body = entries.map((e) => `<url><loc>${escapeXml(e.url)}</loc>${lastmod(e.lastModified)}</url>`).join('\n');
  return new Response(
    `${XML_HEAD}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: xmlHeaders },
  );
}

/** The sitemap index: every non-empty sitemap, dated by its newest entry */
export async function sitemapIndexResponse(): Promise<Response> {
  const all = await Promise.all(SITEMAPS.map(async (name) => ({ name, entries: await sitemapEntries(name) })));
  const body = all
    .filter(({ entries }) => entries.length > 0)
    .map(({ name, entries }) =>
      `<sitemap><loc>${escapeXml(absoluteUrl(sitemapPath(name)))}</loc>${lastmod(latest(entries.map((e) => e.lastModified)))}</sitemap>`)
    .join('\n');
  return new Response(
    `${XML_HEAD}\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`,
    { headers: xmlHeaders },
  );
}

/** KML with a placemark for every property that has coordinates (referenced by the geo sitemap) */
export async function locationsKmlResponse(): Promise<Response> {
  const located = (await publishedProperties()).filter((p) => p.latitude != null && p.longitude != null);
  const placemarks = located.map((p) => [
    '<Placemark>',
    `<name>${escapeXml(p.title)}</name>`,
    p.address ? `<address>${escapeXml(p.address)}</address>` : '',
    `<atom:link href="${escapeXml(absoluteUrl(propertyPath(p)))}"/>`,
    `<Point><coordinates>${p.longitude},${p.latitude}</coordinates></Point>`,
    '</Placemark>',
  ].filter(Boolean).join('')).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2" xmlns:atom="http://www.w3.org/2005/Atom">\n<Document>\n<name>${escapeXml(SITE_NAME)}</name>\n<atom:link href="${escapeXml(absoluteUrl('/'))}"/>\n${placemarks}\n</Document>\n</kml>\n`,
    { headers: { 'Content-Type': 'application/vnd.google-earth.kml+xml; charset=utf-8' } },
  );
}
