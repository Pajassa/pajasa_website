import type { MetadataRoute } from 'next';
import { fetchBlogs, fetchCities, fetchProperties, transformBackendProperty, type BackendProperty } from '@/lib/api';
import { listingsInLocation } from '@/lib/locationListings';
import { APARTMENT_TYPES, apartmentTypeBucket, locationTypePath } from '@/lib/utils';
import { absoluteUrl } from '@/lib/site';

// One sitemap with every indexable page: main pages, city and area pages, their apartment-type
// pages, property pages
// and blog posts (≈1,900 URLs, well under the 50,000 limit). Built from the live data, so
// new or unpublished content shows up or drops out on its own.
export const revalidate = 3600;

const STATIC_PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', priority: 1, changeFrequency: 'daily' },
  { path: '/blog/', priority: 0.8, changeFrequency: 'daily' },
  { path: '/services/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/corporate/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about-us/', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/contact/', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/terms-and-conditions/', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/terms-of-use/', priority: 0.2, changeFrequency: 'yearly' },
];

const trimSlashes = (s: string) => s.replace(/^\/+|\/+$/g, '');
const noindex = (seo?: { is_robots_noindex?: string | null } | null) => seo?.is_robots_noindex === '1';
const date = (value?: string | null) => (value ? new Date(value) : undefined);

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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cities, properties, blogs] = await Promise.all([
    fetchCities({ limit: 2000 }).catch(() => ({ items: [] })),
    fetchProperties({ limit: 1000, sort_by: 'source_order' }).catch(() => ({ items: [] })),
    fetchBlogs({ limit: 500 }).catch(() => ({ items: [] })),
  ]);

  const entries: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  // City and area pages (only those with published listings are returned by the API)
  for (const city of cities.items) {
    const uri = trimSlashes(city.custom_uri || '');
    if (!uri || noindex(city.seo)) continue;
    entries.push({
      url: absoluteUrl(`/${uri}/`),
      changeFrequency: 'weekly',
      priority: city.taxonomy === 'listing-city' ? 0.9 : 0.7,
    });
  }

  // Apartment-type pages (/in/mumbai/2-bhk/, /in/mumbai/powai/studio/) that have listings.
  // Each location's listings are fetched and matched exactly as its page does, so no empty
  // type page is listed. Cached for an hour, like the sitemap.
  const terms = cities.items.filter((term) => trimSlashes(term.custom_uri || '') && !noindex(term.seo));
  const typesPerTerm = await mapLimit(terms, 8, async (term) => {
    const res = await fetchProperties({ city_id: term.id, limit: 1000, sort_by: 'source_order', include_children: true, revalidateSeconds: 3600 })
      .catch(() => ({ items: [] as BackendProperty[] }));
    return new Set(listingsInLocation(res.items, term).map((p) => apartmentTypeBucket(transformBackendProperty(p))));
  });
  // Two location records can share one URL; the page shows only one of them, so list a
  // type for such a URL only when every record sharing it has that type.
  const typesPerUri = new Map<string, Set<string>>();
  terms.forEach((term, i) => {
    const uri = trimSlashes(term.custom_uri || '');
    const seen = typesPerUri.get(uri);
    typesPerUri.set(uri, seen ? new Set([...seen].filter((type) => typesPerTerm[i].has(type))) : typesPerTerm[i]);
  });
  terms.forEach((term) => {
    const uri = trimSlashes(term.custom_uri || '');
    for (const type of APARTMENT_TYPES) {
      if (!typesPerUri.get(uri)?.has(type)) continue;
      entries.push({
        url: absoluteUrl(locationTypePath(`/${uri}/`, type)),
        changeFrequency: 'weekly',
        priority: term.taxonomy === 'listing-city' ? 0.8 : 0.6,
      });
    }
  });

  for (const property of properties.items) {
    if (property.status && property.status !== 'publish') continue;
    if (noindex(property.seo)) continue;
    const path = property.source_uri ? `/${trimSlashes(property.source_uri)}/` : `/properties/${property.slug || property.id}/`;
    entries.push({ url: absoluteUrl(path), lastModified: date(property.updated_at), changeFrequency: 'weekly', priority: 0.6 });
  }

  for (const blog of blogs.items) {
    if (noindex(blog.seo)) continue;
    entries.push({
      url: absoluteUrl(`/blog/${blog.slug}/`),
      lastModified: date(blog.updated_at || blog.created_at),
      changeFrequency: 'monthly',
      priority: 0.5,
    });
  }

  // The same page can be reached through two records (e.g. a city and an area sharing a URI)
  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}
