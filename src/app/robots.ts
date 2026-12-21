import type { MetadataRoute } from 'next';
import { PRODUCTION_ORIGIN, SITE_INDEXABLE } from '@/lib/site';

// Search engines and AI crawlers may read every page. Only the internal API is kept out.
// Only the canonical production origin can advertise a sitemap.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'CCBot',
];

export default async function robots(): Promise<MetadataRoute.Robots> {
  // Test/preview build: keep every crawler out, and don't advertise the sitemap
  if (!SITE_INDEXABLE) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: ['/api/'] },
    ],
    sitemap: `${PRODUCTION_ORIGIN}/sitemap_index.xml`,
    host: PRODUCTION_ORIGIN,
  };
}
