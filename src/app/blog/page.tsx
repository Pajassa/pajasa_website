import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import { withPageSeo } from '@/lib/pageSeo';
import { permanentRedirect } from 'next/navigation';
import { SITE_INDEXABLE } from '@/lib/site';
import { blogListHref } from '@/lib/blogTopics';
import { BlogList } from '@/components/blog/BlogList';

interface BlogListPageProps {
  searchParams: Promise<{ page?: string; q?: string; category?: string }>;
}

async function readParams(searchParams: BlogListPageProps['searchParams']) {
  const params = await searchParams;
  return {
    page: Math.max(1, Number(params.page) || 1),
    q: (params.q || '').trim().slice(0, 80),
    category: (params.category || '').trim().slice(0, 80),
  };
}

// Title and description carried over from the original WordPress (Yoast) blog page.
// Page 2+ canonicalise to themselves; free-text searches are not indexed.
export async function generateMetadata({ searchParams }: BlogListPageProps): Promise<Metadata> {
  const { page, q, category } = await readParams(searchParams);
  const filtered = Boolean(q || category);
  const meta: Metadata = {
    title: { absolute: page > 1 && !filtered ? `Business Travel Blog By PAJASA - Page ${page}` : 'Business Travel Blog By PAJASA' },
    description: page > 1 && !filtered
      ? `Page ${page} of PAJASA's Business Travel Blog: more articles with trends, tips and insights for corporate travellers.`
      : "PAJASA's Business Travel Blog offers a wealth of information on the latest trends, tips, and insights for corporate travellers",
    alternates: { canonical: page > 1 && !filtered ? `/blog/?page=${page}` : '/blog/' },
    ...(filtered && SITE_INDEXABLE ? { robots: { index: false, follow: true } } : {}),
  };
  // Page 1's meta title/description can be changed in the dashboard (Pages → Blog)
  return page === 1 && !filtered ? withPageSeo('blog', meta) : withSocial(meta, { path: '/blog/' });
}

export default async function BlogListPage({ searchParams }: BlogListPageProps) {
  const { page, q, category } = await readParams(searchParams);
  // Old filter addresses: a category or a city topic has its own page now
  const clean = blogListHref({ page, q, category });
  if ((q || category) && !clean.startsWith('/blog/?')) permanentRedirect(clean);
  return <BlogList page={page} q={q} category={category} />;
}
