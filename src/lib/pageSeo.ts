import type { Metadata } from 'next';
import { fetchPageByUri, getImageUrl, type BackendPage } from '@/lib/api';
import { BLOCKED_ROBOTS, SITE_INDEXABLE, SITE_NAME, absoluteUrl } from '@/lib/site';

// Meta titles and descriptions edited in the dashboard (wp-dashboard → Pages / SEO Meta).

const pathOf = (path: string) => (path ? `/${path}/` : '/');
const stripHtml = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Metadata of a page coded in this website, with the meta title / description set in the
 * dashboard (if any) in place of the coded ones. Anything not set keeps `base`.
 */
export async function withPageSeo(path: string, base: Metadata): Promise<Metadata> {
  const page = await fetchPageByUri(path, 3600);
  const seo = page?.seo;
  if (!seo?.title && !seo?.description && !page?.featured_image) return base;
  const title = seo?.title?.trim();
  const description = seo?.description?.trim();
  return {
    ...base,
    ...(title ? { title: { absolute: title } } : {}),
    ...(description ? { description } : {}),
    openGraph: {
      ...base.openGraph,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(page?.featured_image ? { images: [getImageUrl(page.featured_image)] } : {}),
    },
  };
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
  const image = pageImage(page);
  return {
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
    openGraph: {
      title, url, type: 'website', siteName: SITE_NAME, locale: 'en_IN',
      ...(description ? { description } : {}),
      ...(image ? { images: [image] } : {}),
    },
    twitter: { card: 'summary_large_image', title, ...(description ? { description } : {}) },
  };
}
