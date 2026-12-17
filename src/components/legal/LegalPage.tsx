import Link from 'next/link';
import { JsonLd, breadcrumbLd } from '@/lib/seo';

/** Simple page for legal text migrated from the original site. */
export function LegalPage({ title, path, html }: { title: string; path: string; html: string }) {
  return (
    <div className="pt-32 pb-20 bg-[#FAFAF8] text-[#3F3F3F] min-h-screen">
      <JsonLd data={breadcrumbLd([['Home', '/'], [title, path]])} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-[#666666] font-semibold mb-4">
          <Link href="/" className="hover:text-[#F59A16]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[#3F3F3F]">{title}</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-8">{title}</h1>
        <div
          className="wp-content bg-white border border-[#E8E8E8] rounded-2xl p-6 sm:p-10 text-sm sm:text-base leading-relaxed text-[#4A4A4A] space-y-4 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-[#3F3F3F] [&_h3]:text-lg [&_h3]:font-extrabold [&_h3]:text-[#3F3F3F] [&_h4]:font-bold [&_h4]:text-[#3F3F3F] [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_hr]:my-6 [&_hr]:border-[#E8E8E8]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </div>
  );
}
