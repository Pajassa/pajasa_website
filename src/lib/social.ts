import type { Metadata } from 'next';
import { SITE_NAME, absoluteUrl, canonicalUrl } from '@/lib/site';

// Social sharing metadata (Open Graph for Facebook / LinkedIn / WhatsApp, Twitter card for X).
// Every page's metadata goes through withSocial() so a shared link always has a title,
// description and picture. Each value falls back step by step:
//   title:       social title set in the dashboard → meta title
//   description: social description → meta description → site default
//   image:       social image set in the dashboard → the page's own picture
//                → image imported from WordPress → site default share image

export const SITE_DESCRIPTION = 'PAJASA Stay Solutions offers luxury serviced apartments for corporate housing across Mumbai, Pune, Delhi, Gurgaon, Bangalore, Hyderabad, Chennai, London, Singapore, Dubai, and New York.';
export const X_HANDLE = '@pajasaapartment';

/** 1200×630, the size Facebook, LinkedIn and X show as a large preview */
export const DEFAULT_SHARE_IMAGE = { url: '/images/og-default.jpg', width: 1200, height: 630, alt: SITE_NAME };

/**
 * Images in the old WordPress uploads folder (imported Yoast values). They only work while
 * WordPress still serves the domain, so the page's own (CDN) picture is preferred over them.
 */
export function isLegacyImage(url: string): boolean {
  return /^https?:\/\/(?:www\.)?pajasaapartments\.com\/wp-content\//i.test(url);
}

const absolute = (url: string) => (/^https?:\/\//i.test(url) ? url : absoluteUrl(url));

export interface ShareImage { url: string; width?: number; height?: number; alt?: string }

/** The picture a shared link shows, following the fallback order above */
export function pickShareImage(custom: string | null | undefined, own: (string | null | undefined)[], alt: string): ShareImage {
  const image = (custom || '').trim();
  const first = own.map((u) => (u || '').trim()).find(Boolean);
  if (image && !isLegacyImage(image)) return { url: absolute(image), alt };
  if (first) return { url: absolute(first), alt };
  if (image) return { url: image, alt };
  return { ...DEFAULT_SHARE_IMAGE, url: absoluteUrl(DEFAULT_SHARE_IMAGE.url) };
}

/** Plain text of a Metadata title ({ absolute }, { default } or a string) */
function titleText(title: Metadata['title']): string {
  if (!title) return '';
  if (typeof title === 'string') return title;
  return ('absolute' in title && title.absolute) || ('default' in title && title.default) || '';
}

export interface SocialInput {
  /** Values from the page's SEO data (dashboard or imported from Yoast) */
  seo?: { open_graph_title?: string | null; open_graph_description?: string | null; open_graph_image?: string | null } | null;
  /** The page's own pictures, best first: used when no social image is set */
  images?: (string | null | undefined)[];
  /** Alt text for the share image; defaults to the social title */
  imageAlt?: string;
  /** Page path ("/in/mumbai/") for og:url, when the metadata has no URL yet */
  path?: string;
}

/**
 * Completes the Open Graph and Twitter (X) tags of a page's metadata.
 * Values the page already set itself are kept; only missing ones are filled in.
 */
export function withSocial(meta: Metadata, input: SocialInput = {}): Metadata {
  const og = (meta.openGraph || {}) as NonNullable<Metadata['openGraph']> & Record<string, unknown>;
  const seo = input.seo || {};
  const title = seo.open_graph_title?.trim() || titleText(og.title as Metadata['title']) || titleText(meta.title) || SITE_NAME;
  const description = seo.open_graph_description?.trim() || (og.description as string | undefined)
    || meta.description || SITE_DESCRIPTION;
  const custom = seo.open_graph_image?.trim();
  // A social image set for the page wins over a picture the page's code chose
  const images = og.images && !(custom && !isLegacyImage(custom))
    ? og.images
    : [pickShareImage(custom, input.images || [], input.imageAlt || title)];
  const url = (og.url as string | undefined) || (input.path ? canonicalUrl(absoluteUrl(input.path)) : undefined);
  const tw = (meta.twitter || {}) as NonNullable<Metadata['twitter']>;

  return {
    ...meta,
    openGraph: {
      ...og,
      siteName: og.siteName || SITE_NAME,
      locale: og.locale || 'en_IN',
      type: (og as { type?: string }).type || 'website',
      title,
      description,
      images,
      ...(url ? { url } : {}),
    } as Metadata['openGraph'],
    twitter: {
      card: 'summary_large_image',
      site: X_HANDLE,
      creator: X_HANDLE,
      ...tw,
      title: seo.open_graph_title?.trim() || titleText(tw.title as Metadata['title']) || title,
      description: seo.open_graph_description?.trim() || tw.description || description,
      images,
    } as Metadata['twitter'],
  };
}
