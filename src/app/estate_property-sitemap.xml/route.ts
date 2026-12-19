import { sitemapResponse } from '@/lib/sitemaps';

// Listed in /sitemap_index.xml. URLs use the domain this is opened on, so it runs on each
// request; the data behind it is cached for an hour (see src/lib/sitemaps.ts).
export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  return sitemapResponse('estate_property', request);
}
