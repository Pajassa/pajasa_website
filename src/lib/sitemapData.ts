import {
  BackendListError, fetchBlogs, fetchCities, fetchProperties, getApiBaseUrl,
  type BackendBlog, type BackendCity, type BackendProperty, type PaginatedResponse,
} from '@/lib/api';

type PageRequest = { page: number; signal: AbortSignal };
class InvalidSitemapData extends Error {}

function logFailure(error: unknown, details: Record<string, unknown>) {
  const api = URL.canParse(getApiBaseUrl()) ? new URL(getApiBaseUrl()).origin : 'invalid';
  const cause = error instanceof Error ? error.cause : undefined;
  console.error(JSON.stringify({
    event: 'sitemap_generation_failed', api, ...details,
    status: error instanceof BackendListError ? error.status : undefined,
    error: error instanceof InvalidSitemapData ? error.message : error instanceof Error ? error.name : 'UnknownError',
    code: cause && typeof cause === 'object' && 'code' in cause ? cause.code : undefined,
  }));
}

async function requestPage<T>(
  endpoint: string, page: number, deadline: AbortSignal, read: (signal: AbortSignal) => Promise<T>,
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    const signal = AbortSignal.any([deadline, AbortSignal.timeout(10_000)]);
    try {
      signal.throwIfAborted();
      return await read(signal);
    } catch (error) {
      const transient = !(error instanceof BackendListError) ||
        error.status >= 500 || error.status === 408 || error.status === 429;
      const retry = attempt === 1 && transient && !deadline.aborted;
      logFailure(error, { endpoint, page, attempt, retry, timeout: signal.aborted });
      if (!retry) throw error;
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }
}

// An HTTP 200 with truncated or inconsistent pagination is a failed refresh,
// even if some records could be rendered. Accept either zero or one empty page.
async function readList<T extends { id: number }>(
  endpoint: string,
  fetchPage: (options: PageRequest) => Promise<PaginatedResponse<T>>,
  valid: (item: T) => boolean,
  deadline: AbortSignal,
): Promise<T[]> {
  const items: T[] = [];
  const ids = new Set<number>();
  let total: number | undefined;
  for (let page = 1; ; page++) {
    const result = await requestPage(endpoint, page, deadline, async signal => {
      const data = await fetchPage({ page, signal });
      const { limit, total_pages: pages } = data;
      if (!Array.isArray(data.items) || data.page !== page ||
          !Number.isSafeInteger(limit) || limit < 1 ||
          !Number.isSafeInteger(data.total) || data.total < 0 ||
          (total !== undefined && data.total !== total) ||
          (pages !== Math.ceil(data.total / limit) && !(data.total === 0 && pages === 1)) ||
          (page - 1) * limit !== items.length ||
          data.items.length !== Math.min(limit, data.total - items.length)) {
        throw new InvalidSitemapData('Invalid pagination');
      }
      if (!data.items.every(item => item && Number.isSafeInteger(item.id) && valid(item))) {
        throw new InvalidSitemapData('Invalid record');
      }
      const pageIds = new Set(data.items.map(item => item.id));
      if (pageIds.size !== data.items.length || data.items.some(item => ids.has(item.id))) {
        throw new InvalidSitemapData('Repeated record');
      }
      return data;
    });
    total = result.total;
    result.items.forEach(item => ids.add(item.id));
    items.push(...result.items);
    if (items.length === total) return items;
  }
}

const validIds = (ids?: number[]) => ids == null || (Array.isArray(ids) && ids.every(Number.isSafeInteger));
const validProperty = (p: BackendProperty) => typeof p.title === 'string' &&
  (p.source_uri == null || typeof p.source_uri === 'string') &&
  (p.address == null || typeof p.address === 'string') &&
  (p.latitude == null || Number.isFinite(p.latitude)) && (p.longitude == null || Number.isFinite(p.longitude)) &&
  validIds(p.city_ids) && validIds(p.area_ids);

export async function loadSitemapData() {
  const deadline = AbortSignal.timeout(45_000);
  const [properties, cities, blogs] = await Promise.all([
    readList('properties', options => fetchProperties({ ...options, limit: 1000, sort_by: 'source_order' }),
      validProperty, deadline),
    readList('cities', options => fetchCities({ ...options, limit: 2000 }),
      (c: BackendCity) => typeof c.name === 'string' && (c.custom_uri == null || typeof c.custom_uri === 'string'), deadline),
    readList('blogs', options => fetchBlogs({ ...options, limit: 500 }),
      (b: BackendBlog) => typeof b.slug === 'string' && !!b.slug.trim(), deadline),
  ]);

  // The public API filters city_id by exact term membership. Older backends
  // without membership arrays still need the original scoped queries.
  const hasMembership = properties.every(p => p.city_ids && p.area_ids);
  async function atLocation(term: BackendCity) {
    if (!hasMembership) {
      return readList('properties/' + term.id, options => fetchProperties({
        ...options, city_id: term.id, limit: 1000, sort_by: 'source_order', include_children: true,
      }), validProperty, deadline);
    }
    const matches = properties.filter(p => p.city_ids?.includes(term.id) || p.area_ids?.includes(term.id));
    if (Number.isInteger(term.count) && term.count !== matches.length) {
      const error = new InvalidSitemapData('Location count mismatch');
      logFailure(error, { endpoint: 'cities', id: term.id, expected: term.count, actual: matches.length });
      throw error;
    }
    return matches;
  }
  return { properties, cities, blogs, atLocation };
}
