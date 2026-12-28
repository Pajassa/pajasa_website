import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import { notFound } from 'next/navigation';
import { categoryBySlug } from '@/lib/blogTopics';
import { BlogList } from '@/components/blog/BlogList';

interface Props {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const cat = categoryBySlug((await params).category);
  if (!cat) return {};
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const suffix = page > 1 ? ` - Page ${page}` : '';
  const path = `/blog/category/${cat.slug}/`;
  return withSocial({
    title: { absolute: `${cat.name} Articles | Business Travel Blog By PAJASA${suffix}` },
    description: `${page > 1 ? `Page ${page}: ` : ''}${cat.name} articles from PAJASA's Business Travel Blog: guides, tips and insights for corporate travellers and serviced apartment guests in India.`,
    alternates: { canonical: page > 1 ? `${path}?page=${page}` : path },
  }, { path: path });
}

export default async function BlogCategoryPage({ params, searchParams }: Props) {
  const cat = categoryBySlug((await params).category);
  if (!cat) notFound();
  const page = Math.max(1, Number((await searchParams).page) || 1);
  return <BlogList page={page} category={cat.name} />;
}
