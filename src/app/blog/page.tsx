import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Search } from 'lucide-react';
import { fetchBlogs, getBlogImageUrl, type BackendBlog } from '@/lib/api';
import { SITE_INDEXABLE } from '@/lib/site';
import { journalSerif } from '@/components/blog/journalFont';
import { WriteForUsForm } from '@/components/blog/WriteForUsForm';

// "All" shows 13 posts a page (the cover story + 12 cards on page 1); a category or search shows 12
const BLOGS_PER_PAGE = 12;
const ALL_BLOGS_PER_PAGE = 13;

// Title and description carried over from the original WordPress (Yoast) blog page.
// Page 2+ canonicalise to themselves; search and category views are not indexed.
export async function generateMetadata({ searchParams }: BlogListPageProps): Promise<Metadata> {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const filtered = Boolean(params.q?.trim() || params.category?.trim());
  return {
    title: { absolute: page > 1 && !filtered ? `Business Travel Blog By PAJASA - Page ${page}` : 'Business Travel Blog By PAJASA' },
    description:
      "PAJASA's Business Travel Blog offers a wealth of information on the latest trends, tips, and insights for corporate travellers",
    alternates: { canonical: page > 1 && !filtered ? `/blog/?page=${page}` : '/blog/' },
    ...(filtered && SITE_INDEXABLE ? { robots: { index: false, follow: true } } : {}),
  };
}

// Most-used categories in the journal (filter pills and the "Write for us" topics)
const CATEGORIES = [
  'Travel',
  'Serviced Apartments',
  'Business Travel Tips',
  'Business Tycoon',
  'Shopping Malls',
  'Business Parks',
  'Real Estate',
];

// City spotlight buttons: label shown, and the title search that finds that city's articles
const CITY_SPOTLIGHT = [
  { label: 'Mumbai', q: 'Mumbai' },
  { label: 'Pune', q: 'Pune' },
  { label: 'Bengaluru', q: 'Bangalore' },
  { label: 'Hyderabad', q: 'Hyderabad' },
  { label: 'Delhi NCR', q: 'Delhi' },
];

// Fixed site header height, so the sticky filter bar sits just below it
const HEADER_OFFSET = 'top-[65px] sm:top-[69px]';

const serif = journalSerif.className;

interface BlogListPageProps {
  searchParams: Promise<{ page?: string; q?: string; category?: string }>;
}

const formatDate = (dateStr: string, month: 'long' | 'short' = 'short') =>
  new Date(dateStr).toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric' });

const summary = (blog: BackendBlog) => blog.excerpt?.trim() || blog.seo?.description?.trim() || '';

function listHref({ page = 1, q = '', category = '' }: { page?: number; q?: string; category?: string }) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (q) params.set('q', q);
  if (page > 1) params.set('page', String(page));
  const qs = params.toString();
  return qs ? `/blog/?${qs}` : '/blog/';
}

function Dot() {
  return <span className="w-1 h-1 rounded-full bg-[#D6B36A]" aria-hidden="true" />;
}

function ArticleCard({ blog }: { blog: BackendBlog }) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group flex flex-col bg-white border border-[#E6DEC8] hover:border-[#D6B36A] rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-sm hover:shadow-md"
    >
      <div className="overflow-hidden rounded-xl bg-[#ECE5D5] aspect-[16/9] mb-4 relative border border-[#E6DEC8]/70">
        <img
          src={getBlogImageUrl(blog.featured_image)}
          alt={blog.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
      </div>
      {blog.category && (
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#B89448] font-semibold">{blog.category}</span>
        </div>
      )}
      <h3 className={`${serif} text-xl sm:text-2xl leading-[1.28] font-normal text-[#0B1F3A] mb-2 group-hover:text-[#B89448] transition-colors`}>
        {blog.title}
      </h3>
      {summary(blog) && <p className="text-sm text-[#526071] leading-relaxed mb-4 line-clamp-2">{summary(blog)}</p>}
      <div className="mt-auto pt-3 border-t border-[#E6DEC8] flex items-center justify-between text-xs text-[#526071]">
        <span>{formatDate(blog.created_at)}</span>
        {blog.reading_time && <span>{blog.reading_time}</span>}
      </div>
    </Link>
  );
}

function Grid({ blogs }: { blogs: BackendBlog[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
      {blogs.map((blog) => <ArticleCard key={blog.id} blog={blog} />)}
    </div>
  );
}

export default async function BlogListPage({ searchParams }: BlogListPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const q = (params.q || '').trim().slice(0, 80);
  const category = (params.category || '').trim().slice(0, 80);
  const filtered = Boolean(q || category);

  const perPage = filtered ? BLOGS_PER_PAGE : ALL_BLOGS_PER_PAGE;
  const res = await fetchBlogs({ page, limit: perPage, search: q || undefined, category: category || undefined });
  if (page > 1 && page > res.total_pages) notFound();

  // Page 1 without filters leads with the newest article as the cover story.
  const hero = !filtered && page === 1 ? res.items[0] : undefined;
  const items = hero ? res.items.slice(1) : res.items;
  const top = items.slice(0, 6);
  const bottom = items.slice(6);

  const first = res.total ? (page - 1) * perPage + 1 : 0;
  const last = Math.min(page * perPage, res.total);
  const pages = Array.from({ length: res.total_pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === res.total_pages || Math.abs(n - page) <= 1
  );
  const href = (n: number) => listHref({ page: n, q, category });

  const pill = (active: boolean) =>
    `shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors border ${
      active
        ? 'bg-[#F59A16] border-[#F59A16] text-[#3F3F3F] font-bold'
        : 'bg-white/70 border-[#E6DEC8] text-[#0B1F3A] hover:border-[#D6B36A]'
    }`;
  const pageLink =
    'w-9 h-9 rounded-full border border-[#E6DEC8] text-[#0B1F3A] text-xs hover:border-[#0B1F3A] hover:bg-[#ECE5D5] transition-colors flex items-center justify-center';

  return (
    <div className="pt-[65px] sm:pt-[69px] bg-[#F5F1E8] text-[#0B1F3A] min-h-screen selection:bg-[#D6B36A]/30">
      {/* 1. Recent article cover story */}
      {hero ? (
        <section className="border-b border-[#E6DEC8]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center group">
              <Link
                href={`/blog/${hero.slug}`}
                className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#E6DEC8] bg-[#ECE5D5] aspect-[16/9] relative shadow-xl block"
              >
                {/* Featured images are designed 16:9 covers with the title and logo built in: show them whole */}
                <img
                  src={getBlogImageUrl(hero.featured_image)}
                  alt={hero.title}
                  fetchPriority="high"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </Link>

              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-px bg-[#D6B36A]" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#B89448] font-semibold">Recent Article</span>
                </div>
                <h1 className={`${serif} text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] text-[#0B1F3A] font-normal mb-5`}>
                  <Link href={`/blog/${hero.slug}`} className="hover:text-[#B89448] transition-colors">{hero.title}</Link>
                </h1>
                {summary(hero) && <p className="text-[#526071] text-sm sm:text-base leading-[1.75] mb-6">{summary(hero)}</p>}
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#526071] pb-7 mb-7 border-b border-[#E6DEC8]">
                  <span>{formatDate(hero.created_at, 'long')}</span>
                  {hero.category && <><Dot /><span className="uppercase tracking-[0.18em] text-[10px] font-medium text-[#0B1F3A]">{hero.category}</span></>}
                </div>
                <div>
                  <Link
                    href={`/blog/${hero.slug}`}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F59A16] text-[#3F3F3F] text-xs uppercase tracking-[0.18em] font-bold rounded-full hover:bg-[#e08a0b] transition-all shadow-md"
                  >
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="border-b border-[#E6DEC8]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#D6B36A]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#B89448] font-semibold">PAJASA Journal</span>
            </div>
            <h1 className={`${serif} text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] font-normal`}>
              {q ? <>Articles matching “{q}”</> : category ? category : 'Travel Guides & Insights'}
              {category && q && <span className="text-[#B89448]"> in {category}</span>}
            </h1>
            {page > 1 && !filtered && <p className="mt-3 text-sm text-[#526071]">Page {page} of {res.total_pages}</p>}
          </div>
        </section>
      )}

      {/* 2. Sticky filter and search bar */}
      <section id="stories" className={`sticky ${HEADER_OFFSET} z-30 bg-[#F5F1E8]/90 backdrop-blur-xl border-b border-[#E6DEC8] scroll-mt-20`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="shrink-0 inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F59A16] text-[#3F3F3F] text-[10px] uppercase tracking-[0.18em] font-bold shadow-sm">
                {res.total} {res.total === 1 ? 'article' : 'articles'}
              </span>
              <nav aria-label="Blog categories" className="flex items-center gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <Link href={listHref({ q })} className={pill(!category)} aria-current={!category ? 'page' : undefined}>All</Link>
                {CATEGORIES.map((c) => (
                  <Link key={c} href={listHref({ q, category: c })} className={pill(category === c)} aria-current={category === c ? 'page' : undefined}>
                    {c}
                  </Link>
                ))}
              </nav>
            </div>

            <form action="/blog/" method="get" role="search" className="flex items-center gap-3 shrink-0">
              {category && <input type="hidden" name="category" value={category} />}
              <div className="flex items-center gap-2 border border-[#E6DEC8] bg-white/90 rounded-full px-4 py-1.5 w-full sm:w-60 md:w-64 focus-within:border-[#D6B36A] transition-colors shadow-sm">
                <Search className="w-3.5 h-3.5 text-[#526071] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <input
                  name="q"
                  type="search"
                  defaultValue={q}
                  placeholder="Search title, city, or topic..."
                  aria-label="Search articles"
                  className="w-full bg-transparent text-xs text-[#0B1F3A] placeholder:text-[#526071]/75 focus:outline-none"
                />
                {q && (
                  <Link href={listHref({ category })} className="text-[10px] uppercase tracking-[0.18em] text-[#526071] hover:text-[#0B1F3A] shrink-0">
                    Clear
                  </Link>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 3A. First six articles */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        {items.length ? (
          <Grid blogs={top} />
        ) : (
          <div className="py-20 text-center">
            <p className={`${serif} text-2xl text-[#0B1F3A] mb-2`}>No matching articles found</p>
            <p className="text-sm text-[#526071] mb-6">Try another keyword or reset your category filter.</p>
            <Link href="/blog/" className="inline-block px-6 py-2.5 bg-[#0B1F3A] text-[#F5F1E8] text-xs uppercase tracking-[0.18em] rounded-full hover:bg-[#132D52] transition-colors">
              Show All Articles
            </Link>
          </div>
        )}
      </section>

      {/* 4. City spotlight */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden bg-[#0B1F3A] text-[#F5F1E8] rounded-2xl px-6 sm:px-10 lg:px-14 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-xl border border-[#D6B36A]/25">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D6B36A]/10 blur-3xl pointer-events-none" />
          <div className="max-w-xl relative">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-[#D6B36A]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#D6B36A] font-semibold">City Spotlight</span>
            </div>
            <h2 className={`${serif} text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F1E8] mb-3`}>India’s Premier Business Hubs</h2>
            <p className="text-sm text-[#F5F1E8]/75 leading-relaxed">
              Explore neighbourhood guides, executive travel itineraries, and corporate housing stories tailored to India’s key commercial corridors.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 lg:justify-end relative">
            {CITY_SPOTLIGHT.map((city) => (
              <Link
                key={city.label}
                href={`${listHref({ q: city.q })}#stories`}
                className={`px-5 py-2.5 rounded-full border text-xs uppercase tracking-[0.18em] transition-colors ${
                  q.toLowerCase() === city.q.toLowerCase()
                    ? 'bg-[#D6B36A] border-[#D6B36A] text-[#0B1F3A]'
                    : 'border-[#D6B36A]/45 text-[#F5F1E8] hover:bg-[#D6B36A] hover:text-[#0B1F3A]'
                }`}
              >
                {city.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3B. Remaining articles */}
      {bottom.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <Grid blogs={bottom} />
        </section>
      )}

      {/* 5. Pagination */}
      <section className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 ${bottom.length ? '' : 'pt-12 sm:pt-16'}`}>
        <div className="pt-8 border-t border-[#E6DEC8] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#526071]">
            {res.total
              ? <>Showing {first}–{last} of {res.total} articles · Page {page} of {Math.max(1, res.total_pages)}</>
              : 'No articles to show'}
          </p>
          {res.total_pages > 1 && (
            <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2">
              {page > 1 && <Link href={href(page - 1)} rel="prev" aria-label="Previous page" className={pageLink}>&laquo;</Link>}
              {pages.map((n, i) => (
                <span key={n} className="flex items-center gap-2">
                  {i > 0 && n - pages[i - 1] > 1 && <span className="px-1 text-[#526071] text-xs">&hellip;</span>}
                  {n === page ? (
                    <span aria-current="page" className="w-9 h-9 rounded-full bg-[#0B1F3A] text-[#D6B36A] text-xs font-medium flex items-center justify-center shadow-sm">{n}</span>
                  ) : (
                    <Link href={href(n)} className={pageLink}>{n}</Link>
                  )}
                </span>
              ))}
              {page < res.total_pages && <Link href={href(page + 1)} rel="next" aria-label="Next page" className={pageLink}>&raquo;</Link>}
            </nav>
          )}
        </div>
      </section>

      {/* 6. Write for us */}
      <section id="write-for-us" className="border-t border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#B89448] font-semibold block mb-3">Contributor Submissions</span>
              <h2 className={`${serif} text-3xl sm:text-4xl lg:text-[42px] text-[#0B1F3A] font-normal leading-tight mb-5`}>Write for us</h2>
              <div className="w-14 h-[2px] bg-[#D6B36A] mb-6" />
              <p className="text-sm sm:text-base text-[#526071] leading-relaxed mb-8">
                We invite travel writers, corporate housing specialists, and local city guides to share original essays, neighbourhood guides, and practical insights on extended-stay living.
              </p>
              <div className="space-y-4 border-t border-[#E6DEC8] pt-6 text-sm text-[#0B1F3A]/85">
                {[
                  ['Original, well-researched voice:', '800–1,400 words focused on Indian business hubs or corporate hospitality.'],
                  ['Actionable local insight:', 'Neighbourhood recommendations, commute tips, dining, or property trends.'],
                  ['Swift editorial review:', 'Our editors respond to every pitch within 3–5 business days.'],
                ].map(([title, text], i) => (
                  <div key={title} className="flex items-start gap-3">
                    <span className={`${serif} text-[#B89448] text-base leading-none mt-0.5`}>0{i + 1}</span>
                    <p><strong className="font-medium text-[#0B1F3A]">{title}</strong> {text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 bg-white border border-[#E6DEC8] rounded-2xl p-6 sm:p-10 shadow-sm">
              <WriteForUsForm categories={CATEGORIES} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
