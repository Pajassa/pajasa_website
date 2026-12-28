import { conciseTitle } from '@/lib/seoTitle';
import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import { fetchCities, fetchProperties, getApiBaseUrl, getImageUrl, type BackendCity, type BackendProperty } from '@/lib/api';
import { sourceDescription, sourceMetadata, sourceTitle } from '@/lib/seo';
import { BLOCKED_ROBOTS, SITE_INDEXABLE } from '@/lib/site';
import { withSocial } from '@/lib/social';
import { isGuestRecord, streetHint, uniqueDescriptions, uniqueTitles, type DescribedPage, type TitledPage } from '@/lib/uniqueTitles';

// One title per page across the whole site. Pages compute their own title as before; this
// index only swaps in a qualified title when another page already uses the same one.

const trim = (s?: string | null) => (s || '').replace(/^\/+|\/+$/g, '').toLowerCase();

/** Title of a city/area page (page 1) */
export function locationTitle(city: BackendCity): string {
  return city.seo
    ? sourceTitle(city.seo, { kind: 'term', name: city.name })
    : `Service Apartments in ${city.name} | PAJASA`;
}

const locationDescription = (c: BackendCity) => (c.seo ? sourceDescription(c.seo, { kind: 'term', name: c.name }) : '');
const listingDescription = (p: BackendProperty) => sourceDescription(p.seo || {}, { kind: 'post', name: p.title });

/** Title of a listing page */
export const listingTitle = (p: BackendProperty) => sourceTitle(p.seo || {}, { kind: 'post', name: p.title });

const nameSlug = (name: string) =>
  name.replace(/,\s*[^,]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

interface TitleIndex {
  /** key -> [title the page computes itself, unique title to show] */
  titles: Record<string, [base: string, final: string]>;
  /** key -> [description the page computes itself, unique description to show] */
  descriptions: Record<string, [base: string, final: string]>;
  /** Real area pages: [uri, parent uri, slug, name slug] */
  areas: [string, string, string, string][];
  /** City/area id -> its page uri */
  cityUris?: Record<number, string>;
}

async function allPages<T>(load: (page: number) => Promise<{ items: T[]; total: number }>): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; page <= 20; page++) {
    const res = await load(page);
    items.push(...res.items);
    if (!res.items.length || items.length >= res.total) break;
  }
  return items;
}

async function buildIndex(): Promise<TitleIndex> {
  const signal = AbortSignal.timeout(20_000);
  const [properties, cities] = await Promise.all([
    allPages((page) => fetchProperties({ page, limit: 1000, sort_by: 'source_order', signal })),
    allPages((page) => fetchCities({ page, limit: 2000, signal })),
  ]);
  const pages: TitledPage[] = [];
  const base: Record<string, string> = {};
  const baseDesc: Record<string, string> = {};
  const seenUris = new Set<string>();
  for (const c of cities) {
    const uri = trim(c.custom_uri);
    // Two records can share one URL: it is one page
    if (!uri || seenUris.has(uri)) continue;
    seenUris.add(uri);
    const key = `t:${uri}`;
    base[key] = locationTitle(c);
    baseDesc[key] = locationDescription(c);
    pages.push({ key, title: base[key], priority: c.taxonomy === 'listing-area' ? 1 : 0 });
  }
  properties.forEach((p, i) => {
    if (p.status && p.status !== 'publish') return;
    const key = `p:${p.id}`;
    base[key] = listingTitle(p);
    baseDesc[key] = listingDescription(p);
    pages.push({
      key,
      title: base[key],
      // Guest records never keep a plain title over a real listing
      priority: (isGuestRecord(p) ? 100_000 : 10) + i,
      hints: [streetHint(p.address, base[key]), p.size_sqft ? `${p.size_sqft} sq ft` : null],
    });
  });
  const unique = uniqueTitles(pages.map(page => ({
    ...page,
    title: conciseTitle(page.title),
  })), undefined, conciseTitle);
  const descriptionTitles = uniqueTitles(pages);
  const titles: TitleIndex['titles'] = {};
  for (const [key, final] of unique) titles[key] = [base[key], final];
  const described: DescribedPage[] = pages.map((p) => ({
    key: p.key, description: baseDesc[p.key], priority: p.priority, title: descriptionTitles.get(p.key) || p.title,
  }));
  const descriptions: TitleIndex['descriptions'] = {};
  for (const [key, final] of uniqueDescriptions(described)) descriptions[key] = [baseDesc[key], final];

  const uriById = new Map(cities.map((c) => [c.id, trim(c.custom_uri)]));
  const areas: TitleIndex['areas'] = cities
    .filter((c) => c.taxonomy === 'listing-area' && trim(c.custom_uri) && c.parent_id)
    .map((c) => [trim(c.custom_uri), uriById.get(c.parent_id!) || '', c.slug.toLowerCase(), nameSlug(c.name)]);
  const cityUris: Record<number, string> = {};
  for (const [id, uri] of uriById) if (uri) cityUris[id] = uri;
  return { titles, descriptions, areas, cityUris };
}

const getIndex = unstable_cache(buildIndex, ['page-title-index-v4', getApiBaseUrl()], {
  revalidate: 3600, tags: ['properties', 'cities'],
});

async function index(): Promise<TitleIndex | null> {
  try {
    return await getIndex();
  } catch (error) {
    console.error(JSON.stringify({ event: 'title_index_unavailable', error: error instanceof Error ? error.name : 'UnknownError' }));
    return null;
  }
}

/** The unique title for a page, or its own title when the index has none or is out of date */
async function uniqueTitle(key: string, own: string): Promise<string> {
  const entry = (await index())?.titles[key];
  return entry && entry[0] === own ? entry[1] : conciseTitle(own);
}

/** The unique description for a page, or its own when the index has none or is out of date */
async function uniqueDescription(key: string, own: string): Promise<string> {
  const entry = (await index())?.descriptions?.[key];
  return entry && entry[0] === own ? entry[1] : own;
}

/** "Page 3 of …" so paginated pages do not repeat page 1's description */
const pagedDescription = (d: string, page: number) => (d && page > 1 ? `Page ${page}: ${d}` : d);

export async function listingMetadata(p: BackendProperty): Promise<Metadata> {
  const ctx = { kind: 'post' as const, name: p.title };
  const key = `p:${p.id}`;
  const meta = sourceMetadata(p.seo || {}, ctx, await uniqueTitle(key, listingTitle(p)), await uniqueDescription(key, listingDescription(p)),
    { images: [p.featured_image, ...(p.gallery_images || [])].map((img) => (img ? getImageUrl(img) : null)), imageAlt: p.title,
      path: `/${(p.source_uri || '').replace(/^\/+|\/+$/g, '') || `properties/${p.slug}`}/` });
  if (isGuestRecord(p)) meta.robots = SITE_INDEXABLE ? { index: false, follow: true } : BLOCKED_ROBOTS;
  return meta;
}

export async function locationMetadata(city: BackendCity, uri: string, page: number, totalPages: number): Promise<Metadata> {
  const own = locationTitle(city);
  let title = await uniqueTitle(`t:${trim(uri)}`, own);
  if (page > 1) {
    const ctx = { kind: 'term' as const, name: city.name, page, totalPages };
    // A title with %%page%% already numbers its pages; a custom one would repeat page 1's
    const paged = city.seo ? sourceTitle(city.seo, ctx) : own;
    title = conciseTitle(paged !== own ? paged : `${title} - Page ${page}`);
  }
  const social = { images: [city.featured_image ? getImageUrl(city.featured_image) : null], imageAlt: `Service apartments in ${city.name}`, path: `/${trim(uri)}/` };
  return city.seo
    ? sourceMetadata(city.seo, { kind: 'term', name: city.name, page, totalPages }, title,
      pagedDescription(await uniqueDescription(`t:${trim(uri)}`, locationDescription(city)), page), social)
    : withSocial({ title: { absolute: title } }, social);
}

/**
 * The real area page behind a made-up area URL: /in/pune/viman-nagar/ -> "in/pune/vimannagar",
 * /in/pune/camp/ -> "in/pune/camp-pune". Null when there is none.
 */
export async function realAreaUri(parts: string[]): Promise<string | null> {
  const idx = await index();
  if (!idx || parts.length !== 3) return null;
  const path = parts.join('/').toLowerCase();
  const parent = parts.slice(0, 2).join('/').toLowerCase();
  const slug = parts[2].toLowerCase();
  const under = idx.areas.filter(([uri, parentUri]) => parentUri === parent && uri !== path);
  return (under.find((a) => a[2] === slug) || under.find((a) => a[3] === slug))?.[0] || null;
}

/** Page uri of a city or area by id ("in/pune"), or null */
export async function cityUriById(id: number | null | undefined): Promise<string | null> {
  if (!id) return null;
  return (await index())?.cityUris?.[id] || null;
}
