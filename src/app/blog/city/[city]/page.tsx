import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import { notFound } from 'next/navigation';
import { cityBySlug } from '@/lib/blogTopics';
import { BlogList } from '@/components/blog/BlogList';

interface Props {
  params: Promise<{ city: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const city = cityBySlug((await params).city);
  if (!city) return {};
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const suffix = page > 1 ? ` - Page ${page}` : '';
  const path = `/blog/city/${city.slug}/`;
  return withSocial({
    title: { absolute: `${city.label} Business Travel Guides | Blog By PAJASA${suffix}` },
    description: `${page > 1 ? `Page ${page}: ` : ''}${city.label} neighbourhood guides, business hubs and corporate stay tips from PAJASA's Business Travel Blog.`,
    alternates: { canonical: page > 1 ? `${path}?page=${page}` : path },
  }, { path: path });
}

export default async function BlogCityPage({ params, searchParams }: Props) {
  const city = cityBySlug((await params).city);
  if (!city) notFound();
  const page = Math.max(1, Number((await searchParams).page) || 1);
  return <BlogList page={page} q={city.q} heading={`${city.label} Business Travel Guides`} />;
}
