// Blog categories and city topics, each with its own indexable address:
//   /blog/category/business-travel-tips/   /blog/city/mumbai/
// The old filter addresses (/blog/?category=Travel, /blog/?q=Mumbai) redirect here.

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export interface BlogCategory { name: string; slug: string }
export interface BlogCity { label: string; q: string; slug: string }

// Most-used categories in the journal (filter pills and the "Write for us" topics)
export const BLOG_CATEGORIES: BlogCategory[] = [
  'Travel',
  'Serviced Apartments',
  'Business Travel Tips',
  'Business Tycoon',
  'Shopping Malls',
  'Business Parks',
  'Real Estate',
].map((name) => ({ name, slug: slugify(name) }));

// City spotlight: label shown, and the title search that finds that city's articles
export const BLOG_CITIES: BlogCity[] = [
  { label: 'Mumbai', q: 'Mumbai' },
  { label: 'Pune', q: 'Pune' },
  { label: 'Bengaluru', q: 'Bangalore' },
  { label: 'Hyderabad', q: 'Hyderabad' },
  { label: 'Delhi NCR', q: 'Delhi' },
].map((c) => ({ ...c, slug: slugify(c.label) }));

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export const categoryBySlug = (slug: string) => BLOG_CATEGORIES.find((c) => c.slug === slug.toLowerCase());
export const categoryByName = (name: string) => BLOG_CATEGORIES.find((c) => same(c.name, name));
export const cityBySlug = (slug: string) => BLOG_CITIES.find((c) => c.slug === slug.toLowerCase());
/** "Mumbai", "Bangalore" or "Bengaluru" -> the city topic */
export const cityByQuery = (q: string) => BLOG_CITIES.find((c) => same(c.q, q) || same(c.label, q));

const withPage = (path: string, page: number) => (page > 1 ? `${path}?page=${page}` : path);

/** Address of a blog listing. Categories, cities and category+city/query filters get clean paths. */
export function blogListHref({ page = 1, q = '', category = '' }: { page?: number; q?: string; category?: string }): string {
  const cat = category ? categoryByName(category) : undefined;
  const city = q ? cityByQuery(q) : undefined;
  if (cat && city) return withPage(`/blog/category/${cat.slug}/${city.slug}/`, page);
  if (cat && q) {
    const qSlug = slugify(q);
    if (qSlug) return withPage(`/blog/category/${cat.slug}/${qSlug}/`, page);
  }
  if (cat && !q) return withPage(`/blog/category/${cat.slug}/`, page);
  if (city && !category) return withPage(`/blog/city/${city.slug}/`, page);
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (q) params.set('q', q);
  if (page > 1) params.set('page', String(page));
  const qs = params.toString();
  return qs ? `/blog/?${qs}` : '/blog/';
}
