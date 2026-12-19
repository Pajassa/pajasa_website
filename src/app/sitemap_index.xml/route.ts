import { sitemapIndexResponse } from '@/lib/sitemaps';

// The sitemap index, grouped like Yoast SEO's. robots.txt points here and /sitemap.xml
// redirects here. URLs use the domain this is opened on, so it runs on each request; the data
// behind it is cached for an hour (see src/lib/sitemaps.ts).
export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  return sitemapIndexResponse(request);
}
