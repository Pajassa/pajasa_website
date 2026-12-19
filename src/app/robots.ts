import type { MetadataRoute } from 'next';
import { SITE_INDEXABLE, SITE_URL, absoluteUrl } from '@/lib/site';

// Search engines and AI crawlers may read every page. Only the internal API is kept out.
// The sitemap line points at this site (the old WordPress robots.txt pointed at another domain).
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

export default function robots(): MetadataRoute.Robots {
  // Test/preview build: keep every crawler out, and don't advertise the sitemap
  if (!SITE_INDEXABLE) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: ['/api/'] },
    ],
    sitemap: absoluteUrl('/sitemap_index.xml'),
    host: SITE_URL,
  };
}
