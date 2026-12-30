import type { Metadata } from 'next';
import Link from 'next/link';
import { Globe, Mail, Phone } from 'lucide-react';
import { withPageSeo } from '@/lib/pageSeo';
import { withSocial } from '@/lib/social';
import { JsonLd, breadcrumbLd } from '@/lib/seo';
import { CorporateQuoteForm } from '@/components/case-studies/CorporateQuoteForm';

const PATH = '/case-studies/';

const base: Metadata = withSocial(
  {
    title: { absolute: 'Case Studies | PAJASA Serviced Apartments' },
    description:
      'PAJASA corporate accommodation case studies, including how an aircraft maintenance company near Mumbai Airport saved about ₹15 lakh a year through smart inventory planning.',
    alternates: { canonical: PATH },
  },
  { path: PATH },
);

export const generateMetadata = () => withPageSeo('case-studies', base);

type CaseStudy = {
  number: string;
  industry: string;
  title: string;
  stats: { value: string; label: string }[];
  intro: string;
  /** Full case study page */
  href: string;
};

// Add new case studies here; they are numbered in order.
const CASE_STUDIES: CaseStudy[] = [
  {
    number: '01',
    industry: 'Corporate Housing',
    title: 'Corporate Accommodation Near Mumbai Airport: Saving ₹15 Lakh Annually Through Smart Inventory Planning',
    stats: [
      { value: '₹15L', label: 'Approximate annual savings' },
      { value: '33%', label: 'Fixed cost reduction' },
    ],
    intro:
      'An aircraft maintenance company operating near Mumbai Airport needed a reliable corporate accommodation solution for its technical staff. Because the team had to respond quickly to emergency maintenance situations, proximity to the airport was a critical requirement so personnel could arrive at short notice whenever needed. While the company typically accommodated 3–4 employees on a regular basis, occupancy could occasionally drop to just a single guest.',
    href: '/case-studies/corporate-accommodation-near-mumbai-airport/',
  },
];

const h2 = 'text-2xl sm:text-3xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight';
const body = 'text-sm sm:text-base text-[#555555] leading-relaxed';
const eyebrow = 'text-[11px] font-bold uppercase tracking-widest text-[#D67800]';

export default function CaseStudiesPage() {
  return (
    <div className="bg-white text-[#555555]">
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Case Studies', PATH]])} />

      {/* Hero */}
      <section className="bg-[#FAF6EE] border-b border-[#EFEAE0] pt-32 pb-12 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#666666] font-semibold mb-4">
            <Link href="/" className="hover:text-[#F59A16]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#3F3F3F]" aria-current="page">Case Studies</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#3F3F3F]">
            PAJASA Apartments <span className="text-[#F59A16]">Case Studies</span>
          </h1>
          <p className={`${body} mt-4 max-w-2xl`}>
            How companies use PAJASA serviced apartments to house their teams closer to work and spend less on accommodation.
          </p>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {CASE_STUDIES.map((cs) => (
            <article key={cs.number} className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#EFEAE0] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.1)]">
              <div className="lg:col-span-5 bg-[#1E2229] text-white p-7 sm:p-10 flex flex-col">
                <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest">
                  <span className="text-[#F59A16]">Case Study {cs.number}</span>
                  <span className="text-white/40">•</span>
                  <span className="text-slate-300">{cs.industry}</span>
                </div>
                <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight">{cs.title}</h2>
                <dl className="mt-8 grid grid-cols-2 gap-4 lg:mt-auto lg:pt-10">
                  {cs.stats.map((s) => (
                    <div key={s.label} className="flex flex-col-reverse rounded-xl bg-white/5 border border-white/10 p-4">
                      <dt className="mt-1 text-xs text-slate-300">{s.label}</dt>
                      <dd className="text-3xl sm:text-4xl font-extrabold text-[#F59A16]">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-xs text-slate-400">PAJASA Serviced Apartments</p>
              </div>
              <div className="lg:col-span-7 bg-white p-7 sm:p-10">
                <h3 className={eyebrow}>Introduction</h3>
                <p className={`${body} mt-3`}>{cs.intro}</p>
                <Link href={cs.href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F59A16] hover:bg-[#E08905] px-6 py-2.5 text-sm font-bold text-[#1E3A4C] transition-colors">
                  Read complete case study <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section id="contact" className="scroll-mt-24 py-16 lg:py-20 bg-[#FAFAF8] border-t border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className={`${eyebrow} mb-2`}>Get in Touch</p>
              <h2 id="quote-heading" className={h2}>Request a corporate quote</h2>
              <p className={`${body} mt-3`}>Share your requirements and get a customized quote for your business stay.</p>
            </div>
            <ul className="space-y-4">
              {[
                { icon: Mail, href: 'mailto:info@pajasaapartments.com', text: 'info@pajasaapartments.com' },
                { icon: Phone, href: 'tel:+917738777602', text: '+91 77387 77602' },
                { icon: Globe, href: '/', text: 'www.pajasaapartments.com' },
              ].map(({ icon: Icon, href, text }) => (
                <li key={text}>
                  <a href={href} className="flex items-center gap-4 p-4 rounded-xl bg-white border border-[#EFEAE0] shadow-sm text-sm text-[#3F3F3F] hover:border-[#F59A16] transition-colors">
                    <span className="w-10 h-10 rounded-lg bg-[#FFF7EB] text-[#F59A16] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#EFEAE0] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.08)] p-6 sm:p-8">
              <CorporateQuoteForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
