import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { SITE_INDEXABLE } from '@/lib/site';
import { requestOrigin } from '@/lib/sitemaps';

// Search engines and AI crawlers may read every page. Only the internal API is kept out.
// The sitemap line points at the domain robots.txt is opened on, like the sitemaps themselves.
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
  const origin = requestOrigin(await headers());
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: ['/api/'] },
    ],
    sitemap: `${origin}/sitemap_index.xml`,
    host: origin,
  };
}
