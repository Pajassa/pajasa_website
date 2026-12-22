import { describe, expect, it, vi } from 'vitest';

const production = 'https://www.pajasaapartments.com';
const testing = 'https://pajasa.pajasa.com';

async function deployment(indexable: boolean, site = production) {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', site);
  vi.stubEnv('SITE_INDEXABLE', String(indexable));
  const { sitemapOrigin, SITE_INDEXABLE } = await import('@/lib/site');
  const { default: robots } = await import('@/app/robots');
  const { default: config } = await import('../../next.config');
  return { sitemapOrigin, indexable: SITE_INDEXABLE, robots: await robots(), headers: await config.headers!() };
}

describe('sitemap and indexing policy', () => {
  it('pins production to canonical HTTPS regardless of forwarding or host headers', async () => {
    const live = await deployment(true);
    for (const host of ['localhost:3000', '10.0.0.1', '[::1]', 'pajasa.pajasa.com', 'evil.test', 'www.pajasaapartments.com, evil.test']) {
      expect(live.sitemapOrigin(new Headers({ host, 'x-forwarded-host': host, 'x-forwarded-proto': 'http' }))).toBe(production);
    }
    expect(live.sitemapOrigin(new Headers({ 'x-forwarded-host': 'pajasa.pajasa.com', 'x-forwarded-proto': 'https' }))).toBe(production);
    expect(live.indexable).toBe(true);
    expect(live.headers).toEqual([]);
    expect(live.robots).toMatchObject({ sitemap: production + '/sitemap_index.xml' });
    expect(live.robots).not.toHaveProperty('host');
    expect(live.robots.rules).toContainEqual({ userAgent: '*', allow: '/', disallow: ['/api/'] });
  });

  it('keeps the testing domain separate from production canonicals and validates proxy values', async () => {
    const { sitemapOrigin } = await deployment(false);
    const proxy = (host: string, proto: string) => new Headers({
      host: '127.0.0.1:3000', 'x-forwarded-host': host, 'x-forwarded-proto': proto,
    });
    expect(sitemapOrigin(new Headers({ host: 'pajasa.pajasa.com' }))).toBe(testing);
    expect(sitemapOrigin(proxy('pajasa.pajasa.com', 'https'))).toBe(testing);
    expect(sitemapOrigin(proxy('pajasa.pajasa.com', 'http'))).toBe(production);
    expect(sitemapOrigin(proxy('pajasa.pajasa.com, evil.test', 'https'))).toBe(production);
    expect(sitemapOrigin(proxy('10.0.0.1', 'https'))).toBe(production);
  });

  it.each([[false, production], [false, testing], [true, testing]] as const)(
    'blocks preview crawlers with SITE_INDEXABLE=%s on %s', async (flag, site) => {
      const preview = await deployment(flag, site);
      expect(preview.indexable).toBe(false);
      expect(preview.robots).toEqual({ rules: [{ userAgent: '*', disallow: '/' }] });
      expect(preview.headers).toMatchObject([{ headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] }]);
    });
});
