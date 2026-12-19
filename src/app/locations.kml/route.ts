import { locationsKmlResponse } from '@/lib/sitemaps';

// Every property's location, for the geo sitemap. Links use the domain this is opened on.
export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  return locationsKmlResponse(request);
}
