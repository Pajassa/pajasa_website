import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { withPageSeo } from '@/lib/pageSeo';
import { withSocial } from '@/lib/social';
import { JsonLd, breadcrumbLd } from '@/lib/seo';

// Case Study 01, from "PAJASA airport accommodation case study.pdf" (wording kept as written).

const PATH = '/case-studies/corporate-accommodation-near-mumbai-airport/';
const TITLE = 'Corporate Accommodation Near Mumbai Airport: Saving ₹15 Lakh Annually Through Smart Inventory Planning';

const base: Metadata = withSocial(
  {
    title: { absolute: 'Case Study: Corporate Accommodation Near Mumbai Airport | PAJASA' },
    description:
      'How PAJASA helped an aircraft maintenance company near Mumbai Airport cut fixed accommodation costs by 33% and save about ₹15 lakh a year with a dedicated 3 BHK model.',
    alternates: { canonical: PATH },
  },
  { path: PATH },
);

export const generateMetadata = () => withPageSeo('case-studies/corporate-accommodation-near-mumbai-airport', base);

const CHALLENGES = [
  { title: 'Unpredictable occupancy', text: 'The number of employees staying varied from 1 to 4 guests.' },
  { title: 'Emergency readiness', text: 'Accommodation needed to be available close to Mumbai Airport for quick access.' },
  { title: 'Fixed cost burden', text: 'Paying for the entire accommodation inventory every month resulted in unnecessary expenditure when fewer employees were staying.' },
  { title: 'Availability assurance', text: 'The company needed guaranteed access to additional rooms whenever its technical staff requirements increased.' },
];

const TABLE: [string, string, boolean?][] = [
  ['Total dedicated inventory', '3 Bedrooms'],
  ['Fixed monthly commitment', '2 Bedrooms'],
  ['Additional room', 'Pay per usage'],
  ['Fixed inventory cost', '66%'],
  ['Fixed cost reduction', '33%', true],
  ['Additional room availability', 'Exclusively assured'],
];

const RESULTS: [string, boolean?][] = [
  ['33% reduction in fixed accommodation inventory costs.', true],
  ['Accommodation capacity for up to three guests.'],
  ['Dedicated availability of the additional bedroom.'],
  ['Greater flexibility to manage fluctuating employee occupancy.'],
  ['Reliable accommodation near Mumbai Airport for emergency technical requirements.'],
  ['Approximately ₹15 lakh in annual accommodation cost savings.', true],
];

const navy = 'bg-[#0D2340]';
const h2 = 'text-2xl sm:text-3xl font-extrabold text-[#0D2340] tracking-tight';
const body = 'text-sm sm:text-base text-[#3F4A5A] leading-relaxed';
const strong = 'font-semibold text-[#0D2340]';

export default function AirportCaseStudyPage() {
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    about: 'Corporate housing near Mumbai Airport',
    author: { '@type': 'Organization', name: 'PAJASA Stay Solutions Pvt Ltd' },
    publisher: { '@id': 'https://www.pajasaapartments.com/#organization' },
    mainEntityOfPage: `https://www.pajasaapartments.com${PATH}`,
  };

  return (
    <div className="bg-white">
      <JsonLd data={[breadcrumbLd([['Home', '/'], ['Case Studies', '/case-studies/'], ['Mumbai Airport', PATH]]), articleLd]} />

      {/* Hero */}
      <section className={`${navy} text-white pt-32 pb-14 sm:pb-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 font-semibold mb-6">
            <Link href="/" className="hover:text-[#F5B544]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/case-studies/" className="hover:text-[#F5B544]">Case Studies</Link>
            <span className="mx-2">/</span>
            <span className="text-white" aria-current="page">Mumbai Airport</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-slate-300">PAJASA Case Study · Corporate Housing</p>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">{TITLE}</h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                How PAJASA helped an Aircraft Maintenance Company ensure airport accessibility while reducing accommodation costs by 33%
              </p>
            </div>
            <div className="lg:col-span-4 border-t-4 border-[#F5B544] pt-4">
              <p className="text-5xl sm:text-6xl font-extrabold text-[#F5B544]">₹15L</p>
              <p className="mt-1 text-sm text-white">approximate annual savings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Requirement */}
      <section className="py-14 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className={h2}>The Client’s Requirement</h2>
          <p className={body}>An aircraft maintenance company operating near Mumbai Airport was looking for a reliable corporate accommodation solution for its technical staff.</p>
          <p className={body}>
            Since the company’s technical team was required to respond to emergency maintenance situations at the airport, <strong className={strong}>proximity to the airport was a critical requirement.</strong> The accommodation needed to ensure that technical personnel could reach the airport at short notice whenever an emergency requirement arose.
          </p>
          <p className={body}>The company typically accommodated 3–4 employees on a regular basis. However, the number of employees staying at the property could sometimes drop to just one guest.</p>
          <p className={body}>This created a challenge: the company needed to maintain sufficient accommodation capacity for emergency requirements without paying for rooms that remained unoccupied during periods of lower demand.</p>
        </div>
      </section>

      {/* Challenge */}
      <section className="pb-14 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={h2}>The Challenge</h2>
          <p className={`${body} mt-2`}>The key challenge was to balance accommodation availability with actual occupancy.</p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CHALLENGES.map((c) => (
              <li key={c.title} className="rounded-xl bg-[#F1F4F9] p-5">
                <h3 className="font-bold text-[#0D2340]">{c.title}</h3>
                <p className="mt-2 text-sm text-[#3F4A5A] leading-relaxed">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm sm:text-base font-bold text-[#0D2340]">The client wanted flexibility without compromising on the availability of accommodation.</p>
        </div>
      </section>

      {/* Solution */}
      <section className="py-14 lg:py-16 bg-[#F1F4F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <h2 className={h2}>PAJASA’s Unique Solution</h2>
            <p className={body}>
              PAJASA introduced an innovative <strong className={strong}>Dedicated 3 BHK Corporate Accommodation Model</strong>, designed to provide the client with the required flexibility while significantly reducing fixed accommodation costs.
            </p>
            <p className={body}>Instead of charging the company for the entire 3 BHK apartment, PAJASA proposed a hybrid commercial arrangement:</p>
          </div>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className={`lg:col-span-7 rounded-2xl ${navy} text-white p-6`}>
              <div className="grid grid-cols-2 gap-3">
                {['Room 1', 'Room 2'].map((r) => (
                  <span key={r} className="rounded-lg bg-white py-5 text-center text-sm font-bold text-[#0D2340]">{r}</span>
                ))}
              </div>
              <h3 className="mt-5 text-lg font-bold">1. Two Rooms on a Fixed Monthly Contract</h3>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                PAJASA allocated two dedicated bedrooms to the corporate client on a fixed monthly rental basis. This ensured that the company had its regular accommodation requirements covered throughout the month.
              </p>
            </div>
            <div className="lg:col-span-5 rounded-2xl bg-white border-2 border-dashed border-[#D9A24A] p-6">
              <span className="block rounded-lg bg-[#FCE9C6] py-5 text-center text-sm font-bold text-[#0D2340]">Room 3 · Pay per use</span>
              <h3 className="mt-5 text-lg font-bold text-[#0D2340]">2. Third Room on a Pay-per-Usage Basis</h3>
              <p className="mt-2 text-sm text-[#3F4A5A] leading-relaxed">The third bedroom was kept exclusively reserved for the same corporate client but was charged only when actually utilised.</p>
              <p className="mt-2 text-sm text-[#3F4A5A] leading-relaxed">This meant that the client did not have to pay a fixed monthly rental for the third room, even though its availability was assured whenever additional accommodation was required.</p>
            </div>
            <div className="lg:col-span-12 rounded-2xl bg-white p-6">
              <h3 className="text-lg font-bold text-[#0D2340]">3. Dedicated Inventory Assurance</h3>
              <p className="mt-2 text-sm text-[#3F4A5A] leading-relaxed">PAJASA committed that the third bedroom would remain exclusively available to this corporate client and would not be allocated to other corporate guests.</p>
              <p className="mt-2 text-sm text-[#3F4A5A] leading-relaxed">This ensured that the company could accommodate up to three guests without worrying about the availability of additional inventory.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Financial advantage */}
      <section className="py-14 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className={h2}>The Financial Advantage</h2>
          <p className={body}>The innovative arrangement allowed the client to pay fixed monthly charges for only two out of the three available bedrooms.</p>
          <p className={body}>By converting the third room from a fixed-cost commitment into a pay-per-use arrangement, PAJASA helped the company optimise its accommodation expenditure.</p>
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-sm">
              <thead>
                <tr className={`${navy} text-white text-left`}>
                  <th scope="col" className="px-4 py-3 font-bold">Particulars</th>
                  <th scope="col" className="px-4 py-3 font-bold">Commercial Arrangement</th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map(([k, v, hi]) => (
                  <tr key={k} className={`border-b border-[#E3E8EF] ${hi ? 'bg-[#FCE9C6] font-bold text-[#0D2340]' : 'text-[#3F4A5A]'}`}>
                    <th scope="row" className="px-4 py-3 text-left font-[inherit]">{k}</th>
                    <td className="px-4 py-3">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="pb-14 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`rounded-2xl ${navy} text-white p-6 sm:p-8`}>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">The Results: Approximately ₹15 Lakh in Annual Savings</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              PAJASA’s customised accommodation model delivered significant financial benefits without compromising the client’s operational requirements.
            </p>
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {RESULTS.map(([text, hi], i) => (
                <li key={text} className={`flex items-start gap-2.5 text-sm sm:text-base ${hi ? 'font-bold' : ''} ${hi && i > 0 ? 'text-[#F5B544]' : ''}`}>
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#F5B544]" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PAJASA advantage */}
      <section className="pb-14 lg:pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className={h2}>The PAJASA Advantage</h2>
          <p className={body}>This engagement demonstrates how PAJASA goes beyond providing corporate accommodation to create customised hospitality solutions that address real business challenges.</p>
          <p className={body}>By understanding the client’s operational requirements, employee occupancy patterns and cost expectations, PAJASA developed a commercial model that combined dedicated accommodation, assured availability and pay-per-use flexibility.</p>
          <blockquote className="border-t-4 border-[#F5B544] border-b border-b-[#E3E8EF] py-5 text-lg sm:text-xl font-extrabold text-[#0D2340] leading-snug">
            The result was simple: The client got the accommodation availability it needed without having to pay for inventory it did not always use.
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#FCE9C6]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0D2340]">PAJASA – Smarter Corporate Accommodation. Better Cost Optimisation.</h2>
          <p className={body}>Looking for customised corporate accommodation solutions near airports, business hubs or industrial locations?</p>
          <p className={body}>PAJASA helps businesses optimise accommodation costs through flexible, dedicated and professionally managed corporate housing solutions.</p>
          <Link href="/case-studies/#contact" className={`inline-block rounded-lg ${navy} px-6 py-3 text-sm font-bold text-white hover:bg-[#15335C] transition-colors`}>
            Discuss your requirement
          </Link>
        </div>
      </section>
    </div>
  );
}
