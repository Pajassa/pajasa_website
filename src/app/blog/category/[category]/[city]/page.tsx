import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import { notFound } from 'next/navigation';
import { SITE_INDEXABLE } from '@/lib/site';
import { categoryBySlug, cityBySlug } from '@/lib/blogTopics';
import { BlogList } from '@/components/blog/BlogList';

interface Props {
  params: Promise<{ category: string; city: string }>;
  searchParams: Promise<{ page?: string }>;
}

const fromSlug = (slug: string) =>
  decodeURIComponent(slug).replace(/-/g, ' ').replace(/\s+/g, ' ').trim();

const titleCase = (s: string) =>
  s.replace(/\b\w/g, (c) => c.toUpperCase());

function resolveTopic(categorySlug: string, citySlug: string) {
  const cat = categoryBySlug(categorySlug);
  if (!cat) return null;
  const city = cityBySlug(citySlug);
  const q = city ? city.q : fromSlug(citySlug);
  if (!q) return null;
  const label = city ? city.label : titleCase(q);
  const canonicalSlug = city ? city.slug : citySlug.toLowerCase();
  return { cat, city, q, label, path: `/blog/category/${cat.slug}/${canonicalSlug}/` };
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { category, city } = await params;
  const topic = resolveTopic(category, city);
  if (!topic) return {};
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const suffix = page > 1 ? ` - Page ${page}` : '';
  return withSocial({
    title: { absolute: `${topic.cat.name} in ${topic.label} | Business Travel Blog By PAJASA${suffix}` },
    description: `${page > 1 ? `Page ${page}: ` : ''}${topic.cat.name} articles for ${topic.label} from PAJASA's Business Travel Blog: guides, tips and insights for corporate travellers.`,
    alternates: { canonical: page > 1 ? `${topic.path}?page=${page}` : topic.path },
    ...(!topic.city && SITE_INDEXABLE ? { robots: { index: false, follow: true } } : {}),
  }, { path: topic.path });
}

export default async function BlogCategoryCityPage({ params, searchParams }: Props) {
  const { category, city } = await params;
  const topic = resolveTopic(category, city);
  if (!topic) notFound();
  const page = Math.max(1, Number((await searchParams).page) || 1);
  return <BlogList page={page} category={topic.cat.name} q={topic.q} heading={`${topic.cat.name} in ${topic.label}`} />;
}
