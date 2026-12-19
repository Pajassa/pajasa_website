import { sitemapResponse } from '@/lib/sitemaps';

// Listed in /sitemap_index.xml. Rebuilt from the live data at most once an hour.
export const revalidate = 3600;

export function GET() {
  return sitemapResponse('estate_property');
}
