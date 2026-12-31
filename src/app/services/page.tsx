import type { Metadata } from 'next';
import { withPageSeo } from '@/lib/pageSeo';
import Link from 'next/link';
import {
  ArrowRight,
  BriefcaseBusiness,
  ClipboardPenLine,
  Handshake,
  House,
  KeyRound,
  PieChart,
  Settings,
  Torus,
} from 'lucide-react';

const baseMetadata: Metadata = {
  title: 'Our Services | PAJASA Apartments',
  description: 'Explore PAJASA serviced apartments, corporate housing, property management and other accommodation solutions.',
  alternates: { canonical: '/services/' },
};
// Meta title/description can be changed in the dashboard (Pages → built-in pages); these are the defaults
export const generateMetadata = (): Promise<Metadata> => withPageSeo('services', baseMetadata);

const cities = [
  { label: 'Mumbai', slug: 'mumbai' },
  { label: 'Pune', slug: 'pune' },
  { label: 'Delhi', slug: 'new-delhi' },
  { label: 'Chennai', slug: 'chennai' },
  { label: 'Bangalore', slug: 'bengaluru' },
  { label: 'Hyderabad', slug: 'hyderabad' },
  { label: 'Goa', slug: 'goa' },
];

const primaryServices: { title: string; icon: typeof House; description: string; cityLinks?: Record<string, string> }[] = [
  {
    title: 'Serviced Apartments',
    icon: House,
    description: 'Fully furnished apartments for short and extended stays, equipped with modern kitchens, high-speed Wi-Fi, housekeeping, and dedicated caretaker support for a seamless, hotel-free living experience across prime residential and business hubs.',
  },
  {
    title: 'Corporate Housing',
    icon: BriefcaseBusiness,
    // city chips that open the corporate housing guide on the blog
    cityLinks: {
      mumbai: '/blog/corporate-housing-in-mumbai/',
      pune: '/blog/corporate-housing-in-pune/',
      bengaluru: '/blog/corporate-housing-in-bangalore/',
    } as Record<string, string>,
    description: 'Comfortable, reliable accommodation for business travellers and teams, featuring centralized billing, valid B2B GST invoicing, flexible lease terms, and a dedicated point of contact tailored to your corporate travel desk.',
  },
  {
    title: 'Property Management',
    icon: Settings,
    description: 'End-to-end property operations for better owner returns, covering tenant sourcing, background verification, regular maintenance, digital rent collection, and transparent monthly reporting so your asset stays protected and profitable.',
  },
];

// href: tiles with their own page link to it; the rest are plain tiles
const otherServices: { title: string; icon: typeof KeyRound; href?: string }[] = [
  { title: 'Airbnb Management', icon: KeyRound, href: '/services/airbnb-management/' },
  { title: 'Guest house Management', icon: ClipboardPenLine, href: '/services/guest-house-management/' },
  { title: 'Fractional Investment', icon: PieChart, href: '/services/fractional-investment/' },
  { title: 'Japanese Expat Stays', icon: Torus },
  { title: 'PAJASA Property Franchise', icon: Handshake },
  { title: 'Online Rental Agreement', icon: ClipboardPenLine, href: '/services/online-rental-agreement/' },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#faf9f6] text-[#22262c] pt-32">
      <section className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#f59111]">
            <span className="h-0.5 w-8 bg-current" />What We Do<span className="h-0.5 w-8 bg-current" />
          </p>
          <h1 className="mt-5 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Our <span className="text-[#f59111]">Services</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[#666b73] sm:text-xl">
            Smart accommodation and property solutions, designed around people and businesses.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {primaryServices.map(({ title, icon: Icon, description, cityLinks }) => (
            <article key={title} className="flex h-full flex-col rounded-2xl border border-[#eae6df] bg-white p-8 shadow-sm sm:p-9">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#fff7eb] text-[#f59111]">
                <Icon size={26} strokeWidth={2} aria-hidden="true" />
              </span>
              <h2 className="mt-8 text-2xl font-bold tracking-tight">{title}</h2>
              <p className="mt-4 flex-1 text-base leading-7 text-[#666b73]">{description}</p>
              <div className="mt-7 border-t border-[#eae6df] pt-5">
                <ul className="flex flex-wrap gap-2">
                  {cities.map((city) => (
                    <li key={city.slug}>
                      <Link href={cityLinks?.[city.slug] ?? `/in/${city.slug}/`} className="inline-block rounded-md border border-[#eae6df] bg-[#f7f6f3] px-3 py-1.5 text-sm text-[#34383e] transition-colors hover:border-[#f59111] hover:text-[#d67800]">
                        {city.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#eae6df] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Other Services</h2>
          <span className="mt-4 block h-1 w-12 rounded-full bg-[#f59111]" />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {otherServices.map(({ title, icon: Icon, href }) => {
              const inner = (
                <>
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#fff7eb] text-[#f59111]">
                    <Icon size={25} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold leading-snug">{title}</h3>
                </>
              );
              const tile = 'flex min-h-44 flex-col items-center justify-center rounded-2xl border border-[#eae6df] bg-[#faf9f6] px-4 py-6 text-center';
              return href ? (
                <Link key={title} href={href} className={`${tile} transition hover:border-[#f59111] hover:shadow-md hover:text-[#d67800]`}>{inner}</Link>
              ) : (
                <div key={title} className={tile}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#eae6df] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-3xl bg-[linear-gradient(110deg,#22262c,#302925)] px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Looking for the right property solution?</h2>
            <p className="mt-3 text-lg text-[#c9c9cd]">Let&apos;s find the right fit for your stay or property.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#f59111] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#df8108]">
            Talk to Our Team <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
