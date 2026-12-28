import type { Metadata } from 'next';
import { fetchPageByUri, getImageUrl, type BackendPage } from '@/lib/api';
import { BLOCKED_ROBOTS, SITE_INDEXABLE, absoluteUrl } from '@/lib/site';
import { withSocial } from '@/lib/social';

// Meta titles and descriptions edited in the dashboard (wp-dashboard → Pages / SEO Meta).

const pathOf = (path: string) => (path ? `/${path}/` : '/');
const stripHtml = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Metadata of a page coded in this website, with the meta title / description and social
 * sharing values set in the dashboard (if any) in place of the coded ones. Anything not set
 * keeps `base`; social tags are always completed (see src/lib/social.ts).
 */
export async function withPageSeo(path: string, base: Metadata): Promise<Metadata> {
  const page = await fetchPageByUri(path, 3600).catch(() => null);
  const seo = page?.seo;
  const title = seo?.title?.trim();
  const description = seo?.description?.trim();
  const meta: Metadata = {
    ...base,
    ...(title ? { title: { absolute: title } } : {}),
    ...(description ? { description } : {}),
    // Social title/description follow the dashboard's meta values unless set separately
    openGraph: { ...base.openGraph, ...(title ? { title } : {}), ...(description ? { description } : {}) },
  };
  return withSocial(meta, { seo, images: [page ? pageImage(page) : null], path: pathOf(path) });
}

/** Text Google would see first on a dashboard page: used when no meta description is set */
function firstText(page: BackendPage): string {
  for (const s of page.sections) {
    const text = stripHtml(s.type === 'richtext' ? s.html : s.text);
    if (text) return text.length > 156 ? `${text.slice(0, 153).replace(/\s+\S*$/, '')}…` : text;
  }
  return '';
}

/** First image of a dashboard page, for social sharing */
export function pageImage(page: BackendPage): string | null {
  const img = page.featured_image || page.sections.find((s) => s.image_url)?.image_url;
  return img ? getImageUrl(img) : null;
}

/** Metadata of a page built in the dashboard */
export function cmsPageMetadata(page: BackendPage): Metadata {
  const seo = page.seo || {};
  const title = seo.title?.trim() || `${page.title} | PAJASA`;
  const description = seo.description?.trim() || firstText(page) || null;
  const url = absoluteUrl(pathOf(page.path));
  return withSocial({
    title: { absolute: title },
    description,
    alternates: { canonical: seo.canonical || pathOf(page.path) },
    robots: !SITE_INDEXABLE ? BLOCKED_ROBOTS : {
      index: seo.is_robots_noindex !== '1',
      follow: seo.is_robots_nofollow !== '1',
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
    openGraph: { url },
  }, { seo, images: [pageImage(page)] });
}
