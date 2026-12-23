import { SaxesParser } from 'saxes';
import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GET as index } from '@/app/sitemap_index.xml/route';
import { GET as kml } from '@/app/locations.kml/route';
import { GET as posts } from '@/app/post-sitemap.xml/route';
import { GET as pages } from '@/app/page-sitemap.xml/route';
import { GET as properties } from '@/app/estate_property-sitemap.xml/route';
import { GET as countries } from '@/app/country-sitemap.xml/route';
import { GET as cities } from '@/app/property_city-sitemap.xml/route';
import { GET as areas } from '@/app/property_area-sitemap.xml/route';
import { GET as geo } from '@/app/geo-sitemap.xml/route';
import { POST } from '@/app/api/revalidate/route';

// Model the Next cache boundary. Only a resolved callback may replace the
// saved snapshot, and a hard tag expiration clears it immediately.
vi.hoisted(() => {
  vi.stubEnv('SITE_INDEXABLE', 'false');
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.pajasaapartments.com');
});
const cache = vi.hoisted(() => ({
  value: undefined as unknown, stale: false, tags: [] as string[], ttl: 0,
  expire: vi.fn(), path: vi.fn(),
}));
vi.mock('next/cache', () => ({
  unstable_cache(build: () => Promise<unknown>, _keys: string[], options: { tags: string[]; revalidate: number }) {
    cache.tags = options.tags;
    cache.ttl = options.revalidate;
    return async () => {
      if (!cache.value || cache.stale) {
        try {
          cache.value = await build();
          cache.stale = false;
        } catch (error) {
          if (!cache.value) throw error;
        }
      }
      return cache.value;
    };
  },
  revalidateTag(tag: string, profile: unknown) {
    cache.expire(tag, profile);
    if (cache.tags.includes(tag)) cache.value = undefined;
  },
  revalidatePath: cache.path,
}));

const prod = 'www.pajasaapartments.com';
const testHost = 'pajasa.pajasa.com';
const request = (host = prod) => new Request('https://' + host, { headers: { host } });
const listing = {
  id: 1, title: '2 BHK & <View>', bedrooms: 2, source_uri: 'in/mumbai/powai/flat',
  city_ids: [10], area_ids: [20, 21], latitude: 19, longitude: 72,
  updated_at: '2026-03-25T07:15:00.000Z',
};
const routes = { post: posts, page: pages, estate_property: properties, country: countries, property_city: cities, property_area: areas, geo };
const data = {
  properties: [listing],
  cities: [
    { id: 10, name: 'Mumbai', custom_uri: 'in/mumbai', taxonomy: 'listing-city' },
    { id: 20, name: 'Powai', custom_uri: 'in/mumbai/powai', taxonomy: 'listing-area' },
    { id: 21, name: 'Mumbai', custom_uri: 'in/mumbai', taxonomy: 'listing-area' },
  ],
  blogs: [
    { id: 1, slug: 'a&b', created_at: '2026-01-01' },
    { id: 2, slug: 'a&b', created_at: '2026-01-02' },
    { id: 3, slug: 'other', created_at: 'bad-date' },
    { id: 4, slug: 'hidden', seo: { is_robots_noindex: '1' } },
  ],
  // Pages built in the dashboard: coded (system) pages and noindex pages stay out of the sitemap
  'site-pages': [
    { id: 1, path: '', title: 'Home', is_system: true, seo: {}, updated_at: '2026-01-01' },
    { id: 9, path: 'our-services/residential-property-management/delhi', title: 'Delhi', is_system: false, seo: {}, updated_at: '2026-02-01' },
    { id: 10, path: 'our-services/hidden', title: 'Hidden', is_system: false, seo: { is_robots_noindex: '1' } },
  ],
};

function page(items: unknown[], total = items.length, page = 1, limit = 1000) {
  return Response.json({ items, total, page, limit, total_pages: Math.ceil(total / limit) });
}

const backend = (url: string) => page(data[new URL(url).pathname.slice(5) as keyof typeof data]);
const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();
const urls = (xml: string) => Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), match => match[1]);

async function xml(response: Response) {
  expect(response.status).toBe(200);
  const body = await response.text();
  new SaxesParser({ xmlns: true }).write(body).close();
  if (!body.includes('<kml ')) {
    expect(response.headers.get('content-type')).toContain('application/xml');
    expect(body).toContain('href="/main-sitemap.xsl"');
    expect(body).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
  }
  for (const [, date] of body.matchAll(/<lastmod>(.*?)<\/lastmod>/g)) {
    expect(Date.parse(date)).toBeGreaterThan(0);
  }
  return body;
}

beforeEach(() => {
  cache.value = undefined;
  cache.stale = false;
  cache.expire.mockClear();
  vi.stubEnv('REVALIDATE_SECRET', 'fixture-secret');
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubGlobal('fetch', fetchMock.mockReset().mockImplementation(async url => backend(url)));
});

describe('sitemap route handlers', () => {
  it('uses one complete hourly snapshot for all XML, preserves permalinks and avoids duplicates', async () => {
    const sitemap = await xml(await index(request()));
    expect(urls(sitemap)).toEqual(Object.keys(routes).map(name => `https://${prod}/${name}-sitemap.xml`));
    expect(sitemap).toContain('2026-03-25T07:15:00+00:00');
    const paths: string[] = [];
    for (const route of Object.values(routes)) {
      const live = await xml(await route(request()));
      const preview = await xml(await route(request(testHost)));
      expect(preview).toEqual(live.replaceAll(prod, testHost));
      paths.push(...urls(live).map(url => url.replace('https://' + prod, '')));
    }
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toEqual(expect.arrayContaining([
      '/', '/blog/a&amp;b/', '/in/', '/in/mumbai/', '/in/mumbai/2-bhk/',
      '/in/mumbai/powai/2-bhk/', '/in/mumbai/powai/flat/', '/locations.kml',
      '/our-services/residential-property-management/delhi/',
    ]));
    expect(paths).not.toContain('/blog/hidden/');
    expect(paths).not.toContain('/our-services/hidden/');
    expect(await xml(await kml(request()))).toContain('2 BHK &amp; &lt;View&gt;');
    expect(fetchMock).toHaveBeenCalledTimes(4);
    expect(cache.ttl).toBe(3600);
    expect(cache.tags).toEqual(expect.arrayContaining(['properties', 'cities', 'sitemaps', 'pages']));
  });

  it('caches successful empty responses and lists only real categories', async () => {
    fetchMock.mockImplementation(async () => page([]));
    expect(urls(await xml(await index(request())))).toEqual(['https://' + prod + '/page-sitemap.xml']);
    expect(urls(await xml(await properties(request())))).toEqual([]);
    expect(fetchMock).toHaveBeenCalledTimes(4);
  });

  it.each(['blogs', 'cities', 'properties'])('rejects a cold %s failure, retries once and recovers immediately', async endpoint => {
    fetchMock.mockImplementation(async url => url.includes('/api/' + endpoint) ? new Response(null, { status: 503 }) : backend(url));
    const failed = await index(request());
    expect(failed.status).toBe(503);
    expect(failed.headers.get('cache-control')).toBe('no-store');
    expect(failed.headers.get('retry-after')).toBe('60');
    expect(fetchMock.mock.calls.filter(([url]) => url.includes('/api/' + endpoint))).toHaveLength(2);
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining('"status":503'));
    expect(cache.value).toBeUndefined();
    fetchMock.mockImplementation(async url => backend(url));
    expect(urls(await xml(await index(request())))).toHaveLength(7);
  });

  it('aborts hung requests with a fresh signal per attempt', async () => {
    const timeout = AbortSignal.timeout.bind(AbortSignal);
    const timers = vi.spyOn(AbortSignal, 'timeout').mockImplementation(ms => timeout(ms === 10000 ? 5 : ms));
    fetchMock.mockImplementation(async (url, init) => {
      if (!url.includes('/blogs')) return backend(url);
      return new Promise((_, reject) => init.signal!.addEventListener('abort', () => reject(init.signal!.reason)));
    });
    expect((await posts(request())).status).toBe(503);
    expect(timers).toHaveBeenCalledWith(10_000);
    const signals = fetchMock.mock.calls.filter(([url]) => url.includes('/blogs')).map(([, init]) => init.signal);
    expect(signals).toHaveLength(2);
    expect(signals[0]).not.toBe(signals[1]);
    expect(signals.every(signal => signal?.aborted)).toBe(true);
    expect(cache.value).toBeUndefined();
  });

  it('keeps the previous complete snapshot when an hourly refresh fails', async () => {
    const before = await xml(await index(request()));
    cache.stale = true;
    fetchMock.mockImplementation(async () => new Response(null, { status: 403 }));
    expect(await xml(await index(request()))).toBe(before);
    expect(cache.stale).toBe(true);
    fetchMock.mockImplementation(async () => page([]));
    expect(urls(await xml(await index(request())))).toHaveLength(1);
  });

  it('rejects a truncated 200 response and a failed legacy location lookup', async () => {
    fetchMock.mockImplementation(async url => url.includes('/blogs') ? page([], 4) : backend(url));
    expect((await index(request())).status).toBe(503);
    fetchMock.mockImplementation(async url => {
      if (url.includes('city_id=')) return new Response(null, { status: 403 });
      if (url.includes('/properties')) return page([{ ...listing, area_ids: undefined }]);
      return backend(url);
    });
    expect((await areas(request())).status).toBe(503);
    expect(cache.value).toBeUndefined();
  });

  it('retries a transient error without caching an incomplete snapshot', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
    expect(urls(await xml(await index(request())))).toHaveLength(7);
    expect(fetchMock).toHaveBeenCalledTimes(5);
    expect(fetchMock.mock.calls.every(([, init]) => init.cache === 'no-store')).toBe(true);
  });

  it('rejects contradictory membership counts instead of losing apartment-type pages', async () => {
    fetchMock.mockImplementation(async url => url.includes('/cities') ? page([{ ...data.cities[0], count: 2 }]) : backend(url));
    expect((await index(request())).status).toBe(503);
    expect(cache.value).toBeUndefined();
  });

  it('reads every page including a backend-enforced smaller limit', async () => {
    fetchMock.mockImplementation(async url => {
      if (!url.includes('/blogs')) return backend(url);
      const n = Number(new URL(url).searchParams.get('page'));
      return page([{ id: n, slug: 'article-' + n }], 2, n, 1);
    });
    expect(urls(await xml(await posts(request())))).toEqual([1, 2].map(n => `https://${prod}/blog/article-${n}/`));
  });

  it('expires the XML and KML snapshot via the authenticated property webhook', async () => {
    await index(request());
    const invalidate = (secret: string) => POST(new NextRequest('https://' + prod + '/api/revalidate/', {
      method: 'POST', headers: { 'x-revalidate-secret': secret }, body: JSON.stringify({ tags: ['properties'] }),
    }));
    expect((await invalidate('wrong')).status).toBe(401);
    expect(cache.value).toBeDefined();
    expect((await invalidate('fixture-secret')).status).toBe(200);
    expect(cache.expire).toHaveBeenCalledWith('properties', { expire: 0 });
    expect(cache.path).toHaveBeenCalledWith('/properties/[slug]', 'page');
    fetchMock.mockImplementation(async url => url.includes('/properties') ? page([{ ...listing, source_uri: 'in/new' }]) : backend(url));
    expect(await xml(await properties(request()))).toContain('/in/new/');
    expect(await xml(await kml(request()))).toContain('/in/new/');
    expect(fetchMock).toHaveBeenCalledTimes(8);
  });
});
