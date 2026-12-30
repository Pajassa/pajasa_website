import Link from 'next/link';
import type { ReactNode } from 'react';
import { Building2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { JsonLd, breadcrumbLd } from '@/lib/seo';
import { PolicyToc } from './PolicyToc';

export type PolicySection = { id: string; title: string; body: ReactNode };

export const PHONE = '+91 77387 77602';
export const PHONE_HREF = 'tel:+917738777602';
export const EMAIL = 'info@pajasaapartments.com';
export const ADDRESS =
  'PAJASA Stay Solutions Pvt Ltd. HD 183, C20, We Work Enam Sambhav, G Block Road, Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra, 400051';

/** Shared text styles for policy pages */
export const p = 'text-[15px] leading-relaxed text-[#4A4A4A]';
export const strong = 'font-semibold text-[#1A1A1A]';
export const link = 'font-medium text-[#D67800] hover:underline underline-offset-2';

/** The contact card that closes both policies */
export function PolicyContactCard() {
  const rows: [typeof Building2, string, ReactNode][] = [
    [Building2, 'Company Name', 'PAJASA Service Apartments'],
    [Mail, 'Email', <a key="e" href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a>],
    [Phone, 'Phone / WhatsApp', <a key="p" href={PHONE_HREF} className="hover:text-[#D67800] hover:underline">{PHONE}</a>],
    [MapPin, 'Address', ADDRESS],
  ];
  return (
    <div className="rounded-xl border border-[#E8E8E8] bg-white p-5 sm:p-6 space-y-3.5 text-[14.5px]">
      {rows.map(([Icon, label, value]) => (
        <div key={label} className="flex items-start gap-3">
          <Icon className="w-4 h-4 text-[#F59A16] shrink-0 mt-1" strokeWidth={2} aria-hidden="true" />
          <div>
            <strong className={strong}>{label}:</strong> <span className="text-[#4A4A4A]">{value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Policy page: cream hero, sticky table of contents and numbered sections in one card. */
export function PolicyLayout({
  title,
  path,
  subtitle,
  updated,
  intro,
  sections,
}: {
  title: string;
  path: string;
  subtitle: ReactNode;
  updated: string;
  intro: ReactNode;
  sections: PolicySection[];
}) {
  return (
    <div className="bg-white text-[#3F3F3F]">
      <JsonLd data={breadcrumbLd([['Home', '/'], [title, path]])} />

      <section className="bg-[#FAF6EE] border-b border-[#EFEAE0] pt-32 print:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="print:hidden text-xs text-[#666666] font-semibold mb-5">
            <Link href="/" className="hover:text-[#F59A16]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#3F3F3F]" aria-current="page">{title}</span>
          </nav>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#D67800] mb-3">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            PAJASA Service Apartments
          </p>
          <h1 className="font-extrabold text-4xl sm:text-5xl text-[#1A1A1A] tracking-tight leading-tight mb-4">{title}</h1>
          <div className="max-w-3xl text-base sm:text-lg text-[#555555] leading-relaxed mb-4">{subtitle}</div>
          <p className="text-xs sm:text-sm text-[#6B7280]">
            Last updated: <strong className="font-semibold text-[#3F3F3F]">{updated}</strong>
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="print:hidden lg:col-span-3 lg:sticky lg:top-28">
            <PolicyToc items={sections.map(({ id, title }) => ({ id, title }))} />
          </aside>

          <article className="lg:col-span-9 print:col-span-12">
            <div className="bg-white border border-[#E8E8E8] rounded-2xl p-6 sm:p-10 shadow-sm print:border-0 print:shadow-none print:p-0">
              <div className="bg-[#FAF6EE] border border-[#EFEAE0] rounded-xl px-5 py-4 text-[15px] leading-relaxed text-[#3F3F3F] mb-8">{intro}</div>
              <div className="divide-y divide-[#E8E8E8]">
                {sections.map(({ id, title, body }, i) => (
                  <section key={id} id={id} className="scroll-mt-32 py-9 first:pt-0 last:pb-0 break-inside-avoid">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-7 h-7 rounded-md bg-[#FFF7EB] text-[#D67800] text-xs font-bold flex items-center justify-center shrink-0" aria-hidden="true">
                        {i + 1}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A]">{title}</h2>
                    </div>
                    <div className="space-y-4">{body}</div>
                  </section>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
