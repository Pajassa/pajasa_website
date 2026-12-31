/* eslint-disable @next/next/no-img-element -- dashboard images can live on any host, which next/image would reject */
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { getImageUrl, type BackendPage, type PageSection } from '@/lib/api';
import { JsonLd, breadcrumbLd } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

// Renders a page built in the dashboard (wp-dashboard → Pages) from its sections.

const ORANGE = '#f59111';
const RICH =
  'wp-content text-base sm:text-[17px] leading-7 sm:leading-8 text-[#555a62] space-y-4 [&_a]:text-[#d67800] [&_a]:underline [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-[#22262c] [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#22262c] [&_h4]:font-bold [&_h4]:text-[#22262c] [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ul]:marker:text-[#f59111] [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1.5 [&_img]:rounded-xl [&_img]:my-4 [&_strong]:text-[#22262c] [&_blockquote]:border-l-4 [&_blockquote]:border-[#f59111] [&_blockquote]:pl-4 [&_blockquote]:italic';

const stripHtml = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const filled = <T extends { title?: string; text?: string; image_url?: string }>(items: T[] = []) =>
  items.filter((it) => it.title?.trim() || it.text?.trim() || it.image_url);

/** Plain text with line breaks as paragraphs */
function Paras({ text, className = '' }: { text?: string; className?: string }) {
  const parts = (text || '').split(/\n{2,}|\n/).map((p) => p.trim()).filter(Boolean);
  return <>{parts.map((p, i) => <p key={i} className={className}>{p}</p>)}</>;
}

function Button({ label, url, center }: { label?: string; url?: string; center?: boolean }) {
  if (!label?.trim()) return null;
  const href = url?.trim() || '/contact/';
  const cls = 'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#df8108]';
  const inner = <>{label}<ArrowRight size={18} aria-hidden="true" /></>;
  const wrap = center ? 'mt-8 flex justify-center' : 'mt-8';
  return (
    <div className={wrap}>
      {/^https?:\/\//i.test(href)
        ? <a href={href} className={cls} style={{ background: ORANGE }} target="_blank" rel="noopener noreferrer">{inner}</a>
        : <Link href={href} className={cls} style={{ background: ORANGE }}>{inner}</Link>}
    </div>
  );
}

function Heading({ text, center }: { text?: string; center?: boolean }) {
  if (!text?.trim()) return null;
  return (
    <div className={center ? 'text-center' : ''}>
      <h2 className="text-3xl font-extrabold tracking-tight text-[#22262c] sm:text-4xl">{text}</h2>
      <span className={`mt-4 block h-1 w-12 rounded-full ${center ? 'mx-auto' : ''}`} style={{ background: ORANGE }} />
    </div>
  );
}

const Img = ({ url, alt, className }: { url: string; alt?: string; className: string }) =>
  <img src={getImageUrl(url)} alt={alt || ''} loading="lazy" decoding="async" className={className} />;

const COLS: Record<number, string> = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' };

function SectionBody({ s, isFirst }: { s: PageSection; isFirst: boolean }) {
  switch (s.type) {
    case 'hero': {
      const HeadingTag = isFirst ? 'h1' : 'h2';
      return (
        <div className={`grid items-center gap-10 ${s.image_url ? 'lg:grid-cols-2' : ''}`}>
          <div className={s.image_url ? '' : 'mx-auto max-w-3xl text-center'}>
            {s.heading && <HeadingTag className="text-4xl font-extrabold tracking-tight text-[#22262c] sm:text-5xl">{s.heading}</HeadingTag>}
            {stripHtml(s.text) && <div className={`${RICH} mt-6 text-lg sm:text-lg`} dangerouslySetInnerHTML={{ __html: s.text! }} />}
            {s.subheading && <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: ORANGE }}>{s.subheading}</p>}
            <Button label={s.button_label} url={s.button_url} center={!s.image_url} />
          </div>
          {s.image_url && <Img url={s.image_url} alt={s.image_alt || s.heading} className="w-full rounded-3xl object-cover shadow-sm" />}
        </div>
      );
    }
    case 'richtext':
      // Full container width, so text sections line up with the hero, breadcrumb and card sections.
      return (
        <div>
          <Heading text={s.heading} />
          {stripHtml(s.html) || /<img/i.test(s.html || '') ? <div className={`${RICH} ${s.heading ? 'mt-8' : ''}`} dangerouslySetInnerHTML={{ __html: s.html! }} /> : null}
        </div>
      );
    case 'cards': {
      const items = filled(s.items);
      return (
        <>
          <Heading text={s.heading} center />
          {s.text && <div className="mx-auto mt-5 max-w-3xl text-center text-lg text-[#666b73]"><Paras text={s.text} /></div>}
          <div className={`mt-12 grid gap-6 ${COLS[s.columns || 3] || COLS[3]}`}>
            {items.map((it, i) => (
              <article key={i} className="flex flex-col rounded-2xl border border-[#eae6df] bg-white p-7 shadow-sm">
                {it.image_url
                  ? <Img url={it.image_url} alt={it.image_alt || it.title} className="mb-5 aspect-[4/3] w-full rounded-xl object-cover" />
                  : <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff7eb]" style={{ color: ORANGE }}><CheckCircle2 size={24} aria-hidden="true" /></span>}
                {it.title && <h3 className="text-xl font-bold tracking-tight text-[#22262c]">{it.title}</h3>}
                {it.text && <div className="mt-3 space-y-2 text-base leading-7 text-[#666b73]"><Paras text={it.text} /></div>}
              </article>
            ))}
          </div>
        </>
      );
    }
    case 'checklist': {
      const items = (s.items || []).map((it) => it.title?.trim()).filter(Boolean);
      return (
        <>
          <Heading text={s.heading} center />
          {s.text && <div className="mx-auto mt-5 max-w-3xl text-center text-lg text-[#666b73]"><Paras text={s.text} /></div>}
          <ul className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((t, i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl border border-[#eae6df] bg-white px-5 py-4 font-semibold text-[#22262c]">
                <CheckCircle2 size={20} className="shrink-0" style={{ color: '#16a34a' }} aria-hidden="true" />{t}
              </li>
            ))}
          </ul>
        </>
      );
    }
    case 'steps': {
      const items = filled(s.items);
      return (
        <>
          <Heading text={s.heading} center />
          {s.text && <div className="mx-auto mt-5 max-w-3xl text-center text-lg text-[#666b73]"><Paras text={s.text} /></div>}
          <ol className="mt-12 grid gap-5 md:grid-cols-2">
            {items.map((it, i) => (
              <li key={i} className="flex gap-5 rounded-2xl border border-[#eae6df] bg-white p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-white" style={{ background: ORANGE }}>{i + 1}</span>
                <div>
                  {it.title && <h3 className="text-lg font-bold text-[#22262c]">{it.title}</h3>}
                  {it.text && <div className="mt-2 space-y-2 leading-7 text-[#666b73]"><Paras text={it.text} /></div>}
                </div>
              </li>
            ))}
          </ol>
        </>
      );
    }
    case 'image':
      return (
        <div className="mx-auto max-w-5xl">
          <Heading text={s.heading} center />
          {s.image_url && (
            <figure className={s.heading ? 'mt-10' : ''}>
              <Img url={s.image_url} alt={s.image_alt || s.heading} className="w-full rounded-3xl border border-[#eae6df]" />
              {s.caption && <figcaption className="mt-3 text-center text-sm text-[#666b73]">{s.caption}</figcaption>}
            </figure>
          )}
        </div>
      );
    case 'faq': {
      const items = (s.items || []).filter((it) => it.title?.trim() && it.text?.trim());
      return (
        <div className="mx-auto max-w-4xl">
          <Heading text={s.heading} center />
          <div className="mt-10 space-y-3">
            {items.map((it, i) => (
              <details key={i} className="group rounded-2xl border border-[#eae6df] bg-white p-5 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-[#22262c]">
                  <h3>{it.title}</h3>
                  <ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" style={{ color: ORANGE }} aria-hidden="true" />
                </summary>
                <div className="mt-3 space-y-2 leading-7 text-[#666b73]"><Paras text={it.text} /></div>
              </details>
            ))}
          </div>
        </div>
      );
    }
    case 'cta':
      return (
        <div className="flex flex-col items-start justify-between gap-7 rounded-3xl bg-[linear-gradient(110deg,#22262c,#302925)] px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-center">
          <div>
            {s.heading && <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{s.heading}</h2>}
            {s.text && <div className="mt-3 space-y-2 text-lg text-[#c9c9cd]"><Paras text={s.text} /></div>}
          </div>
          <div className="shrink-0 [&>div]:mt-0"><Button label={s.button_label} url={s.button_url} /></div>
        </div>
      );
  }
}

/** "residential-property-management" → "Residential Property Management" */
const segmentLabel = (seg: string) =>
  decodeURIComponent(seg).split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

/**
 * Breadcrumb trail. Service pages follow their URL, one crumb per segment:
 * Home / Our Services / Residential Property Management / Mumbai. Other pages: Home / page title.
 */
function crumbs(page: BackendPage): [string, string][] {
  const out: [string, string][] = [['Home', '/']];
  const segs = page.path.split('/').filter(Boolean);
  if (segs[0] !== 'our-services' || segs.length < 2) {
    out.push([page.title, `/${page.path}/`]);
    return out;
  }
  out.push(['Our Services', '/services/']);
  segs.slice(1).forEach((seg, i) => {
    out.push([segmentLabel(seg), `/${segs.slice(0, i + 2).join('/')}/`]);
  });
  return out;
}

export function CmsPage({ page }: { page: BackendPage }) {
  const sections = page.sections || [];
  const firstIsHero = sections[0]?.type === 'hero' && !!sections[0].heading;
  const trail = crumbs(page);
  const faqs = sections.filter((s) => s.type === 'faq')
    .flatMap((s) => (s.items || []).filter((it) => it.title?.trim() && it.text?.trim()));

  return (
    <div className="bg-[#faf9f6] pt-28 text-[#22262c]">
      <JsonLd data={breadcrumbLd(trail)} />
      {faqs.length > 0 && (
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          url: absoluteUrl(`/${page.path}/`),
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.title, acceptedAnswer: { '@type': 'Answer', text: f.text } })),
        }} />
      )}
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-6 text-xs font-semibold text-[#666b73] sm:px-6 lg:px-8">
        {trail.map(([name, href], i) => (
          <span key={href}>
            {i > 0 && <span className="mx-2">/</span>}
            {i < trail.length - 1 ? <Link href={href} className="hover:text-[#f59111]">{name}</Link> : <span className="text-[#22262c]">{name}</span>}
          </span>
        ))}
      </nav>
      {/* A page without a hero still gets one H1: its title */}
      {!firstIsHero && (
        <header className="mx-auto max-w-7xl px-4 pb-4 pt-10 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{page.title}</h1>
        </header>
      )}
      {sections.map((s, i) => {
        const cream = s.background ? s.background === 'cream' : s.type === 'hero';
        return (
          <section key={s.id || i} className={`${cream ? 'bg-[#faf9f6]' : 'bg-white'} ${i > 0 && !cream ? 'border-t border-[#eae6df]' : ''} py-16 sm:py-20`}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionBody s={s} isFirst={i === 0 && firstIsHero} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
