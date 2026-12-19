import { locationsKmlResponse } from '@/lib/sitemaps';

// Every property's location, for the geo sitemap. Rebuilt at most once an hour.
export const revalidate = 3600;

export function GET() {
  return locationsKmlResponse();
}
