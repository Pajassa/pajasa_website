import type { MetadataRoute } from 'next';
import { fetchBlogs, fetchCities, fetchProperties } from '@/lib/api';
import { absoluteUrl } from '@/lib/site';

// One sitemap with every indexable page: main pages, city and area pages, property pages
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
