import crypto from 'crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';

const DEFAULT_TAGS = ['properties', 'cities', 'sitemaps'];

function safeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function readSecret(request: NextRequest): string {
  const headerSecret = request.headers.get('x-revalidate-secret')?.trim();
  if (headerSecret) return headerSecret;
  const auth = request.headers.get('authorization') || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  return request.nextUrl.searchParams.get('secret')?.trim() || '';
}

/** On-demand cache invalidation endpoint called by wp-dashboard/backend when listings change. */
export async function POST(request: NextRequest) {
  const expected = process.env.REVALIDATE_SECRET?.trim();
  if (!expected) {
    return Response.json({ error: 'REVALIDATE_SECRET is not configured' }, { status: 500 });
  }

  const provided = readSecret(request);
  if (!provided || !safeEqual(provided, expected)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: { tags?: unknown; paths?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const rawTags = Array.isArray(body.tags)
    ? body.tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0 && t.length <= 256)
    : [];
  const tags = Array.from(new Set(rawTags.length > 0 ? rawTags : DEFAULT_TAGS));

  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  // Also invalidate dynamic route page caches and any explicitly requested literal paths
  revalidatePath('/[countryCode]/[[...slug]]', 'page');
  revalidatePath('/properties/[slug]', 'page');

  const rawPaths = Array.isArray(body.paths)
    ? body.paths.filter((p): p is string => typeof p === 'string' && p.startsWith('/'))
    : [];
  const paths = Array.from(new Set(rawPaths));
  for (const p of paths) {
    revalidatePath(p);
  }

  return Response.json({ revalidated: true, tags, paths, now: Date.now() });
}
