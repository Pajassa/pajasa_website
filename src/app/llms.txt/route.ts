import { fetchBlogs, fetchCities } from '@/lib/api';
import { absoluteUrl } from '@/lib/site';

// llms.txt (https://llmstxt.org): a plain summary of the site for AI assistants and answer
// engines. Built from the live data, so new cities, areas and posts appear on their own.
export const revalidate = 3600;

const link = (name: string, path: string, note?: string) => `- [${name}](${absoluteUrl(path)})${note ? `: ${note}` : ''}`;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export async function GET() {
  const [cities, blogs] = await Promise.all([
    fetchCities({ limit: 2000 }).catch(() => ({ items: [] })),
    fetchBlogs({ limit: 25 }).catch(() => ({ items: [] })),
  ]);
  const uriOf = (c: { custom_uri?: string | null }) => (c.custom_uri || '').replace(/^\/+|\/+$/g, '');
  const cityPages = cities.items
    .filter((c) => c.taxonomy === 'listing-city' && uriOf(c).split('/').length <= 2 && uriOf(c) !== 'other')
    .sort((a, b) => b.count - a.count);
  const areaPages = cities.items
    .filter((c) => c.taxonomy === 'listing-area' && uriOf(c).split('/').length === 3)
    .sort((a, b) => b.count - a.count)
    .slice(0, 60);

  const text = [
    '# PAJASA Service Apartments',
    '',
    '> PAJASA Stay Solutions Pvt Ltd offers fully furnished serviced apartments for corporate housing, business travel, relocations and extended stays across major Indian cities and global hubs.',
    '',
    'Key facts:',
    '- Fully furnished 1, 2, 3 and 4+ BHK serviced apartments and studios, with housekeeping, Wi-Fi, kitchen and a caretaker.',
    '- Stays from one night to long-term corporate leases; nightly, weekly and monthly rates.',
    '- GST-compliant invoicing for companies, with registered offices in Mumbai, Hyderabad and Gurugram.',
    '- Contact: +91 77387 77602, info@pajasaapartments.com. Corporate desk: Mon–Sat, 9 am–6 pm IST.',
    '',
    `The full list of pages is in the XML sitemap: ${absoluteUrl('/sitemap_index.xml')}`,
    '',
    '## Main pages',
    link('Home', '/', 'overview of PAJASA serviced apartments'),
    link('Services', '/services/', 'corporate housing, long stays, short stays, project teams, relocation'),
    link('Corporate Housing Program', '/corporate/', 'housing for companies and project teams'),
    link('About Us', '/about-us/'),
    link('Contact', '/contact/', 'phone, email, offices and enquiry form'),
    link('Blog', '/blog/', 'business travel, city guides and serviced apartment advice'),
    link('Terms and Conditions', '/terms-and-conditions/', 'booking, cancellation, refund and privacy terms'),
    '',
    '## Serviced apartments by city',
    ...cityPages.map((c) => link(`Service apartments in ${c.name}`, `/${uriOf(c)}/`, plural(c.count, 'apartment'))),
    '',
    '## Popular neighbourhoods',
    ...areaPages.map((c) => link(`${c.name}${c.parent_name ? `, ${c.parent_name}` : ''}`, `/${uriOf(c)}/`, plural(c.count, 'apartment'))),
    '',
    '## Latest articles',
    ...blogs.items.map((b) => link(b.title, `/blog/${b.slug}/`, b.seo?.description || undefined)),
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
