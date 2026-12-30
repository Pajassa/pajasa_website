import { expandedBlogTitle } from '@/lib/blogTitles';
import { conciseTitle, SEO_TITLE_LENGTH } from '@/lib/seoTitle';
import type { Metadata } from 'next';
import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, ChevronRight, Clock, Tag, User } from 'lucide-react';
import { fetchBlogBySlug, getBlogImageUrl, type BackendBlog } from '@/lib/api';
import { renderWpContent } from '@/lib/wpautop';
import { JsonLd, SourceCanonical, breadcrumbLd, sourceDescription, sourceMetadata, sourceTitle } from '@/lib/seo';
import { SITE_URL, absoluteUrl } from '@/lib/site';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

// One API call per request, shared by generateMetadata and the page
const getArticle = cache(async (slug: string): Promise<BackendBlog | null> => {
  try {
    return await fetchBlogBySlug(slug);
  } catch {
    return null;
  }
});

const EDITORIAL_TITLES: Readonly<Record<string, string>> = {
  'role-of-artificial-intelligence-in-transforming-travel-industry': 'How AI Is Transforming the Travel Industry',
  'the-role-of-influencers-in-promoting-service-apartments': 'How Influencers Promote Service Apartments',
  'what-business-travellers-want-from-service-apartment-provider': 'What Business Travellers Want from Service Apartments',
};

// Title, description, robots and canonical come from the original WordPress (Yoast) post.
export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  const seo = article.seo || {};
  const context = { kind: 'post' as const, name: article.title };
  const title = sourceTitle(seo, context);
  const shortened = conciseTitle(expandedBlogTitle(article.slug, title));
  const image = article.featured_image ? getBlogImageUrl(article.featured_image) : null;
  // Posts without their own description fall back to the excerpt, never the site default
  const description = sourceDescription(seo, context) || article.excerpt || undefined;
  const meta = sourceMetadata(seo, context, title.length > SEO_TITLE_LENGTH && Object.hasOwn(EDITORIAL_TITLES, article.slug)
    ? EDITORIAL_TITLES[article.slug] : shortened, description, { images: [image], path: `/blog/${article.slug}/` });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: article.created_at,
      ...(article.updated_at ? { modifiedTime: article.updated_at } : {}),
    } as Metadata['openGraph'],
  };
}

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const path = `/blog/${article.slug}/`;
  const image = article.featured_image ? getBlogImageUrl(article.featured_image) : undefined;
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    ...(article.seo?.description ? { description: article.seo.description } : {}),
    ...(image ? { image } : {}),
    datePublished: article.created_at,
    dateModified: article.updated_at || article.created_at,
    ...(article.category ? { articleSection: article.category } : {}),
    ...(article.tags?.length ? { keywords: article.tags.join(', ') } : {}),
    author: { '@type': 'Organization', name: 'PAJASA', url: absoluteUrl('/') },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: 'en-IN',
  };

  return (
    <div className="pt-36 pb-24 bg-[#FAFAF8] text-[#3F3F3F] min-h-screen">
      <SourceCanonical seo={article.seo} path={path} />
      <JsonLd data={[articleLd, breadcrumbLd([['Home', '/'], ['Blog', '/blog/'], [article.title, path]])]} />
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#666666] font-semibold pt-2">
          <Link href="/" className="hover:text-[#F59A16] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          <Link href="/blog/" className="hover:text-[#F59A16] transition-colors">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          <span className="text-[#3F3F3F] truncate font-extrabold">{article.title}</span>
        </nav>

        {/* Header Block */}
        <header className="space-y-4 pb-6 border-b border-[#E8E8E8]">
          {article.category && (
            <span className="inline-block px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F59A16] text-xs font-extrabold uppercase tracking-wider">
              {article.category}
            </span>
          )}

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight">
            {article.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#666666]">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#F59A16]" aria-hidden="true" />
              <time dateTime={article.created_at}>{formatDate(article.created_at)}</time>
            </div>
            {article.author && (
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <span>By {article.author}</span>
              </div>
            )}
            {article.reading_time && (
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <span>{article.reading_time}</span>
              </div>
            )}
          </div>
        </header>

        {/* Featured Image: shown whole at its own proportions (a fixed 16:9 box cropped the sides of 2:1 banners) */}
        {image && (
          <div className="rounded-2xl overflow-hidden bg-slate-100 border border-[#E8E8E8] shadow-xs">
            <img src={image} alt={article.title} fetchPriority="high" className="block w-full h-auto" />
          </div>
        )}

        {/* Excerpt Lead */}
        {article.excerpt && (
          <div className="p-6 rounded-2xl bg-orange-50/50 border border-orange-100 text-sm sm:text-base font-semibold text-[#3F3F3F] leading-relaxed">
            {article.excerpt}
          </div>
        )}

        {/* Content Body */}
        <div className="bg-white border border-[#E8E8E8] rounded-2xl p-6 sm:p-10 shadow-xs space-y-6 text-sm sm:text-base leading-relaxed text-[#4A4A4A]">
          {article.content ? (
            <div
              className="wp-content"
              dangerouslySetInnerHTML={{
                __html: renderWpContent(article.content).replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"'),
              }}
            />
          ) : (
            <p className="leading-relaxed">{article.excerpt || article.seo?.description}</p>
          )}
        </div>

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-4">
            <span className="text-xs font-bold text-[#666666] flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-[#F59A16]" aria-hidden="true" />
              Tags:
            </span>
            {article.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded-lg bg-white border border-[#E8E8E8] text-xs font-semibold text-[#3F3F3F]">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Back Link */}
        <div className="pt-8">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#E8E8E8] hover:border-[#F59A16] text-xs font-bold text-[#3F3F3F] hover:text-[#F59A16] transition-all shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 text-[#F59A16]" aria-hidden="true" />
            <span>Back to All Articles</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
