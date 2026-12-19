import { sitemapIndexResponse } from '@/lib/sitemaps';

// The sitemap index, as Yoast SEO served it on the original site. robots.txt points here,
// and /sitemap.xml redirects here. Rebuilt from the live data at most once an hour.
export const revalidate = 3600;

export function GET() {
  return sitemapIndexResponse();
}
