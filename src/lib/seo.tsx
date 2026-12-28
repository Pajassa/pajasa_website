import type { Metadata } from 'next';
import { SourceSeo } from '@/lib/api';
import { BLOCKED_ROBOTS, SITE_INDEXABLE, absoluteUrl, canonicalUrl } from '@/lib/site';
import { withSocial, type SocialInput } from '@/lib/social';

// Metadata from the original site's Yoast values. Absent values are omitted, never generated.
// The canonical is rendered by <SourceCanonical> because metadata URLs are rewritten by
// trailingSlash, and some original canonicals have no trailing slash.
// Yoast settings on the original site (wpseo_titles): separator sc-dash, site name, title templates.
const SEP = '-';
const SITENAME = 'PAJASA Service Apartments';
const TITLE_TEMPLATE = {
  term: '%%term_title%% Archives %%page%% %%sep%% %%sitename%%', // Yoast default (no custom template set)
  post: '%%title%% By PAJASA', // title-estate_property
};

export interface SourceContext {
  kind: 'term' | 'post';
  name: string;
  page?: number;
  totalPages?: number;
}

function resolveYoast(template: string, ctx: SourceContext): string {
  // Values without variables are output verbatim (including any double spaces)
  if (!template.includes('%%')) return template;
  const page = ctx.page && ctx.page > 1 ? `Page ${ctx.page} of ${ctx.totalPages ?? ctx.page}` : '';
  const out = template
    .replace(/%%(term_title|title)%%/g, ctx.name)
    .replace(/%%sep%%/g, SEP)
    .replace(/%%sitename%%/g, SITENAME)
    .replace(/%%page%%/g, page)
    .replace(/%%\w+%%/g, '');
  // Yoast collapses whitespace left by empty variables
  return out.replace(/\s+/g, ' ').trim();
}

/** The page title Yoast would output: the custom title, else the post type's template */
export function sourceTitle(seo: SourceSeo, ctx: SourceContext): string {
  return resolveYoast(seo.title || TITLE_TEMPLATE[ctx.kind], ctx);
}

/** The meta description Yoast would output ('' when there is none) */
export function sourceDescription(seo: SourceSeo, ctx: SourceContext): string {
  return seo.description ? resolveYoast(seo.description, ctx) : '';
}

/**
 * `title`/`description` replace Yoast's (used to keep them unique across the site).
 * `social` gives the page's own pictures for the share image (see src/lib/social.ts).
 */
export function sourceMetadata(seo: SourceSeo, ctx: SourceContext, title?: string, description?: string,
  social: Omit<SocialInput, 'seo'> = {}): Metadata {
  const meta: Metadata = {
    title: { absolute: title || sourceTitle(seo, ctx) },
    // No custom description and no template: Yoast outputs none, so suppress the site default
    description: description || sourceDescription(seo, ctx) || null,
    robots: !SITE_INDEXABLE ? BLOCKED_ROBOTS : {
      index: seo.is_robots_noindex !== '1',
      follow: seo.is_robots_nofollow !== '1',
      // Same preview directives Yoast sent on the original site
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
    openGraph: seo.source_url ? { url: canonicalUrl(seo.source_url) } : {},
  };
  return withSocial(meta, {
    ...social,
    seo: {
      open_graph_title: seo.open_graph_title ? resolveYoast(seo.open_graph_title, ctx) : null,
      open_graph_description: seo.open_graph_description,
      open_graph_image: seo.open_graph_image,
    },
  });
}

/**
 * Canonical link: an explicit href, else the original page's Yoast canonical, else `path`
 * (the page's own address). Old-domain URLs are moved onto the current site address.
 */
export function SourceCanonical({ seo, href, path }: { seo?: SourceSeo | null; href?: string; path?: string }) {
  const canonical = href || seo?.canonical || seo?.source_url || (path ? absoluteUrl(path) : '');
  return canonical ? <link rel="canonical" href={canonicalUrl(canonical)} /> : null;
}

/** Structured data (schema.org JSON-LD). `<` is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** BreadcrumbList schema from [name, path] pairs. */
export function breadcrumbLd(items: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}
