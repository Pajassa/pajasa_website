import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString?: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function cityUrl(city: string): string {
  const slug = city.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `/in/${slug}/`;
}

/** Apartment type shown on cards: "Studio", "1 RK" or "2 BHK". */
// The listing title names the type ("2 BHK Service Apartments in …"); it wins over the bedroom
// count, which is wrong on some migrated listings (a "2 BHK" title stored with 0 bedrooms).
export function apartmentType(p: { bedrooms: number; title: string }): string {
  if (/\b1\s?RK\b/i.test(p.title)) return '1 RK';
  if (/studio/i.test(p.title)) return 'Studio';
  const inTitle = p.title.match(/\b(\d)\s?BHK\b/i);
  if (inTitle) return `${inTitle[1]} BHK`;
  if (!p.bedrooms) return 'Studio';
  return `${p.bedrooms} BHK`;
}

/** Apartment-type filter buckets, in display order (4+ bedrooms share one bucket). */
export const APARTMENT_TYPES = ['Studio', '1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK+'] as const;

export function apartmentTypeBucket(p: { bedrooms: number; title: string }): string {
  const t = apartmentType(p);
  return t.endsWith('BHK') && parseInt(t, 10) >= 4 ? '4 BHK+' : t;
}

// Apartment-type pages live at clean URLs: /in/mumbai/2-bhk/, /in/mumbai/powai/studio/
const TYPE_SLUGS: Record<string, string> = {
  Studio: 'studio',
  '1 RK': '1-rk',
  '1 BHK': '1-bhk',
  '2 BHK': '2-bhk',
  '3 BHK': '3-bhk',
  '4 BHK+': '4-bhk',
};

/** URL segment for an apartment type ("2 BHK" -> "2-bhk"); '' for an unknown type. */
export function typeSlug(type: string): string {
  return TYPE_SLUGS[type] ?? '';
}

/** Apartment type for a URL segment ("2-bhk" -> "2 BHK"); '' when the segment is not a type. */
export function typeFromSlug(slug: string): string {
  return Object.keys(TYPE_SLUGS).find((type) => TYPE_SLUGS[type] === slug.toLowerCase()) ?? '';
}

/** Type as written in page titles and headings ("4 BHK+" -> "4+ BHK"). */
export function typeTitle(type: string): string {
  return type === '4 BHK+' ? '4+ BHK' : type;
}

/** Location URL with an optional type and page: ("/in/mumbai/", "2 BHK", 2) -> "/in/mumbai/2-bhk/page/2/" */
export function locationTypePath(basePath: string, type = '', page = 1): string {
  const base = basePath.endsWith('/') ? basePath : `${basePath}/`;
  const withType = type && typeSlug(type) ? `${base}${typeSlug(type)}/` : base;
  return page > 1 ? `${withType}page/${page}/` : withType;
}
