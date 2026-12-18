'use client';

// Footer in the approved "PAJASA Corporate Footer Redesign" layout:
// 1. Directory with tabs (Indian Cities / Services / Global Hubs), a filter box and
//    expandable area lists. Every link stays in the HTML so search engines can crawl it.
// 2. Brand + socials | Company links | Contact PAJASA (locations, direct desk, CTA, trust badge)
// 3. Legal bar
// Links point at this site's real URLs (from LOCATIONS_DATA), not the design's placeholders.

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { LOCATIONS_DATA } from '@/config/locationsData';

type Item = { label: string; href: string };
type Group = { id: string; label: string; href: string; children: Item[] };
type TabKey = 'cities' | 'services' | 'global';

// ---------- Directory data ----------
const india = LOCATIONS_DATA.find((c) => c.code === 'in');

// Area pages that exist on the site for cities listed under "Other Indian Cities"
const EXTRA_AREAS: Record<string, [string, string][]> = {
  'New Delhi': [
    ['Connaught Place', 'connaught-place'], ['Saket', 'saket'], ['Nehru Place', 'nehru-place'],
    ['Greater Kailash', 'greater-kailash'], ['Hauz Khas', 'hauz-khas'], ['Vasant Kunj', 'vasant-kunj'],
    ['Defence Colony', 'defence-colony'], ['Lajpat Nagar', 'lajpat-nagar'], ['South Extension', 'south-extension'],
    ['Dwarka', 'dwarka'], ['Chanakyapuri', 'chanakyapuri'], ['AIIMS', 'aiims'],
  ],
  Gurugram: [
    ['Cyber City', 'cyber-city'], ['DLF Phase 1', 'dlf-phase-1'], ['DLF Phase 2', 'dlf-phase-2'],
    ['Sohna Road', 'sohna-road'], ['MG Road', 'mg-road'], ['Udyog Vihar', 'udyog-vihar'],
    ['Sushant Lok', 'sushant-lok'], ['South City 1', 'south-city-1'], ['Medanta Hospital', 'medanta-hospital'],
  ],
  Noida: [['Sector 26', 'sector-26'], ['Sector 105', 'sector-105'], ['Sector 135', 'sector-135']],
  Goa: [
    ['Calangute Beach', 'calangute-beach'], ['Candolim Beach', 'candolim-beach'], ['Baga Beach', 'baga-beach'],
    ['Anjuna Beach', 'anjuna-beach'], ['Vagator Beach', 'vagator-beach'], ['Colva Beach', 'colva-beach'],
    ['Palolem Beach', 'palolem-beach'], ['Miramar Beach', 'miramar-beach'], ['South Goa', 'south-goa'],
  ],
};

const CITY_GROUPS: Group[] = (india?.cities ?? []).flatMap((city) => {
  if (city.name === 'Other Indian Cities') {
    return (city.locations ?? []).map((l) => ({
      id: `c-${l.slug}`,
      label: `Service Apartments in ${l.name}`,
      href: l.slug,
      children: (EXTRA_AREAS[l.name] ?? []).map(([name, slug]) => ({
        label: `Service Apartments in ${name}, ${l.name}`,
        href: `${l.slug}${slug}/`,
      })),
    }));
  }
  return [
    {
      id: `c-${city.slug}`,
      label: `Service Apartments in ${city.name}`,
      href: city.slug,
      children: (city.locations ?? [])
        .filter((l) => l.slug !== city.slug)
        .map((l) => ({ label: `Service Apartments in ${l.name}, ${city.name}`, href: l.slug })),
    },
  ];
});

// Goa has area pages, so list it right after the main cities (in Coimbatore's old spot).
{
  const goa = CITY_GROUPS.findIndex((g) => g.label.endsWith(' Goa'));
  const coimbatore = CITY_GROUPS.findIndex((g) => g.label.endsWith(' Coimbatore'));
  if (goa > coimbatore && coimbatore >= 0) CITY_GROUPS.splice(coimbatore, 0, ...CITY_GROUPS.splice(goa, 1));
}

const HUBS = ['Mumbai', 'Pune', 'New Delhi', 'Hyderabad', 'Chennai', 'Goa', 'Bengaluru'];
const hubHref = (name: string) => `/in/${name.toLowerCase().replace(/\s+/g, '-')}/`;

const SERVICE_GROUPS: Group[] = [
  {
    id: 's-service-apartments',
    label: 'Service Apartments',
    href: '/properties',
    children: HUBS.map((h) => ({ label: `Service Apartments in ${h}`, href: hubHref(h) })),
  },
  {
    id: 's-corporate-housing',
    label: 'Corporate Housing',
    href: '/corporate',
    children: HUBS.map((h) => ({ label: `Corporate Housing in ${h}`, href: hubHref(h) })),
  },
  {
    id: 's-property-management',
    label: 'Property Management',
    href: '/services',
    children: HUBS.map((h) => ({ label: `Property Management in ${h}`, href: hubHref(h) })),
  },
  {
    id: 's-guest-house',
    label: 'Guest House Management',
    href: '/services',
    children: HUBS.map((h) => ({ label: `Guest House Management in ${h}`, href: hubHref(h) })),
  },
  {
    id: 's-japanese-stays',
    label: 'Japanese Stays',
    href: '/services',
    children: HUBS.map((h) => ({ label: `Japanese Stays in ${h}`, href: hubHref(h) })),
  },
];

// Dubai (ae) has no properties yet, so it is left out
const GLOBAL_GROUPS: Group[] = LOCATIONS_DATA.filter((c) => c.code !== 'in' && c.code !== 'ae').flatMap((country) =>
  country.cities.map((city) => ({
    id: `g-${city.slug}`,
    label: city.name === country.country ? city.name : `${city.name}, ${country.country}`,
    href: city.slug,
    children: (city.locations ?? [])
      .filter((l) => l.slug !== city.slug)
      .map((l) => ({ label: `Service Apartments in ${l.name}, ${city.name}`, href: l.slug })),
  })),
);

// US cities with listings, besides New York (which has its own entry above)
const US_CITIES: [string, string][] = [
  ['Atlanta', 'atlanta'], ['Austin', 'austin'], ['Boston', 'boston'], ['Chicago', 'chicago'],
  ['Dallas', 'dallas'], ['Detroit', 'detroit'], ['Houston', 'houston'], ['Los Angeles', 'los-angeles'],
  ['Miami', 'miami'], ['Philadelphia', 'philadelphia'], ['Phoenix', 'phoenix'],
  ['San Francisco', 'san-francisco'], ['Seattle', 'seattle'], ['Washington D.C.', 'washington-d-c'],
];
GLOBAL_GROUPS.push({
  id: 'g-usa',
  label: 'USA',
  href: '/us/',
  children: US_CITIES.map(([name, slug]) => ({ label: `Service Apartments in ${name}, USA`, href: `/us/${slug}/` })),
});

const TABS: { key: TabKey; label: string; heading: string; suffix: string; groups: Group[]; cols: string }[] = [
  {
    key: 'cities',
    label: 'Indian Cities',
    heading: `Service Apartments in ${CITY_GROUPS.length} Indian Cities`,
    suffix: 'Cities',
    groups: CITY_GROUPS,
    cols: 'lg:grid-cols-4',
  },
  {
    key: 'services',
    label: 'Services',
    heading: 'Explore Other Services at PAJASA',
    suffix: 'Services',
    groups: SERVICE_GROUPS,
    cols: 'lg:grid-cols-5',
  },
  {
    key: 'global',
    label: 'Global Hubs',
    heading: 'Our Presence Globally',
    suffix: 'Destinations',
    groups: GLOBAL_GROUPS,
    cols: 'lg:grid-cols-4',
  },
];

const COMPANY: Item[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Services', href: '/services' },
  { label: 'Blogs', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'All Properties', href: '/properties' },
  { label: 'Enterprise Booking Desk', href: '/corporate' },
  { label: 'Team PAJASA', href: '/about-us' }, // no team page yet
];

const SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/pajasaapartments/',
    d: 'M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/pajasa.apartment',
    d: 'M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/pajasa.apartments',
    d: 'M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z',
  },
  {
    name: 'X',
    href: 'https://twitter.com/pajasaapartment',
    d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@pajasaapartments4393',
    d: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
];

const PHONE = '+91 77387 77602';

const OFFICES = [
  {
    city: 'Mumbai',
    address: 'HD 183, C20, WeWork Enam Sambhav, G Block Road, Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra, 400051.',
    gstin: '27AAHCP7561R1ZH',
  },
  {
    city: 'Hyderabad',
    address: '3rd Floor, 1-60/8, Co-Working Spaces, KNR Square Building, Gachibowli, Serilingampally, Hyderabad, Telangana, 500023.',
    gstin: '36AAHCP7561R1ZI',
  },
  {
    city: 'Gurugram',
    address: '5th Floor, DLF Two Horizon Centre, WeWork Two Horizon Centre, Golf Course Road, Sector 43, Gurugram, Haryana, 122002.',
    gstin: '06AAHCP7561R1ZL',
  },
];
const EMAIL = 'info@pajasaapartments.com';

const linkCls = 'hover:text-[#F59A16] focus-visible:text-[#F59A16] transition-colors';

// ---------- Component ----------
export function Footer() {
  const [tab, setTab] = useState<TabKey>('cities');
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  
  const selectTab = (i: number, focus = false) => {
    setTab(TABS[i].key);
    setOpen(null);
    if (focus) tabRefs.current[i]?.focus();
  };

  const copy = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(msg);
    } catch {
      setToast('Unable to copy');
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2400);
  };

  return (
    <footer id="pajasa-footer" className="bg-[#0E2A33] border-t border-[#1E4350] text-[#D4DEE2] text-sm">
      {/* ============ 1. Directory ============ */}
      <div className="pt-10 pb-12 border-b border-[#1E4350]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#1E4350]">
            <div
              role="tablist"
              aria-label="PAJASA directory: cities, services and global hubs"
              className="flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {TABS.map((t, i) => {
                const on = t.key === tab;
                return (
                  <button
                    key={t.key}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${t.key}`}
                    aria-controls={`panel-${t.key}`}
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => selectTab(i)}
                    onKeyDown={(e) => {
                      const n =
                        e.key === 'ArrowRight' ? (i + 1) % TABS.length
                        : e.key === 'ArrowLeft' ? (i + TABS.length - 1) % TABS.length
                        : e.key === 'Home' ? 0
                        : e.key === 'End' ? TABS.length - 1
                        : null;
                      if (n !== null) {
                        e.preventDefault();
                        selectTab(n, true);
                      }
                    }}
                    className={`min-h-[44px] pt-3 pb-3.5 border-b-2 text-[16px] font-bold uppercase tracking-[0.06em] whitespace-nowrap cursor-pointer transition-colors ${
                      on ? 'text-[#F59A16] border-[#F59A16]' : 'text-[#A9BAC0] border-transparent hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

          </div>

          {/* All three panels are in the HTML (crawlable); only the active one is shown */}
          {TABS.map((t) => {
            const isActive = t.key === tab;
            const rows = t.groups;
            return (
              <div
                key={t.key}
                id={`panel-${t.key}`}
                role="tabpanel"
                aria-labelledby={`tab-${t.key}`}
                aria-label={t.heading}
                hidden={!isActive}
              >
                {t.key !== 'cities' && (
                  <div className="flex justify-between items-baseline gap-2 mt-7 mb-4">
                    <h2 className="font-display text-base font-bold text-white">{t.heading}</h2>
                    <span className="text-xs text-[#A9BAC0]">{rows.length} {t.suffix}</span>
                  </div>
                )}

                {
                  <ul className={`grid grid-cols-1 sm:grid-cols-2 ${t.cols} gap-x-8 gap-y-0.5 items-start`}>
                    {rows.map((g) => {
                      const expanded = isActive && open === g.id;
                      return (
                        <li key={g.id} className="py-0.5">
                          <div className="flex items-center justify-between gap-1">
                            <Link href={g.href} className={`block flex-1 py-1.5 pointer-coarse:py-3 text-[15px] text-[#A9BAC0] ${linkCls}`}>
                              {g.label}
                            </Link>
                            {g.children.length > 0 && (
                              <button
                                type="button"
                                aria-expanded={expanded}
                                aria-controls={`areas-${g.id}`}
                                aria-label={`Show areas for ${g.label}`}
                                onClick={() => setOpen(expanded ? null : g.id)}
                                className={`shrink-0 w-8 h-8 cursor-pointer transition-transform motion-reduce:transition-none ${
                                  expanded ? 'rotate-180 text-[#F59A16]' : 'text-[#A9BAC0]'
                                }`}
                              >
                                ▾
                              </button>
                            )}
                          </div>
                          {g.children.length > 0 && (
                            <ul id={`areas-${g.id}`} hidden={!expanded} className="mt-0.5 mb-1.5 pl-3 border-l border-[#1E4350]">
                              {g.children.map((c) => (
                                <li key={c.href + c.label}>
                                  <Link href={c.href} className={`block py-1 pointer-coarse:py-2.5 text-[14px] text-[#A9BAC0] ${linkCls}`}>
                                    {c.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                }
              </div>
            );
          })}
        </div>
      </div>

      {/* ============ 2. Brand | Quick links | Corporate locations | Contact ============ */}
      <div className="bg-[#0B2129] py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_1.35fr_1.05fr] gap-y-10 lg:divide-x lg:divide-[#2A4A55]">
            {/* Column 1: Brand + socials */}
            <div className="md:pr-8 lg:pr-10">
              <Link href="/" aria-label="PAJASA Stay Solutions home" className="inline-block">
                <img
                  loading="lazy"
                  decoding="async"
                  src="https://dcdza1qr0mu11.cloudfront.net/uploads/wp/2024/11/pajasa_apartments.webp.webp"
                  alt="PAJASA Service Apartments"
                  className="h-20 w-auto object-contain"
                />
              </Link>
              <p className="mt-5 text-[17px] leading-7 text-[#E3EAED] max-w-[36ch]">
                Premium Service Apartments for business, relocation and long-term stays in Mumbai and other major cities.
              </p>
              <p className="mt-5 font-display text-[17px] font-bold uppercase text-[#F59A16]">
                PAJASA | Your Extended Stay Partner
              </p>
              <span id="follow" className="block mt-6 font-display text-[17px] font-bold uppercase text-white">
                Follow us
              </span>
              <SocialIcons labelledBy="follow" size="lg" className="mt-4" />
            </div>

            {/* Column 2: Quick links */}
            <nav aria-labelledby="h-company" className="md:pl-0 lg:px-8">
              <FooterHeading id="h-company">Quick Links</FooterHeading>
              <ul className="space-y-1.5 pl-2">
                {COMPANY.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={`block py-1 pointer-coarse:py-2 text-[17px] text-[#E3EAED] ${linkCls}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 3: Corporate locations */}
            <div className="md:pr-8 lg:px-8" aria-labelledby="h-locations">
              <FooterHeading id="h-locations">Corporate Locations</FooterHeading>
              <p className="font-display text-[17px] font-bold text-[#F59A16] mb-4">PAJASA Stay Solutions PVT LTD</p>
              <address className="not-italic text-[17px] leading-7 text-[#D4DEE2] space-y-4">
                {OFFICES.map((o) => (
                  <p key={o.city} className="flex gap-3">
                    <PinIcon />
                    <span>
                      <strong className="font-bold text-white">{o.city}:</strong> {o.address}
                      <br />
                      GSTIN: {o.gstin}
                    </span>
                  </p>
                ))}
              </address>
            </div>

            {/* Column 4: Contact */}
            <div className="lg:pl-8" aria-labelledby="h-contact">
              <FooterHeading id="h-contact">Contact PAJASA</FooterHeading>
              <div className="flex items-center justify-between gap-3 mb-3">
                <a href="tel:+917738777602" className={`inline-flex items-center gap-3 min-h-10 font-display text-[17px] font-semibold tabular-nums text-white whitespace-nowrap ${linkCls}`}>
                  <svg className="w-6 h-6 shrink-0 text-[#F59A16]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <span>{PHONE}</span>
                </a>
                <CopyButton onClick={() => copy(PHONE, 'Phone number copied')} label="Copy phone number" />
              </div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <a href={`mailto:${EMAIL}`} className={`inline-flex items-center gap-3 min-h-10 min-w-0 text-[17px] text-white ${linkCls}`}>
                  <svg className="w-6 h-6 shrink-0 text-[#F59A16]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {/* Wraps after the @ when the column is narrow, instead of cutting the address off */}
                  <span className="break-words">{EMAIL.split('@')[0]}@<wbr />{EMAIL.split('@')[1]}</span>
                </a>
                <CopyButton onClick={() => copy(EMAIL, 'Email address copied')} label="Copy email address" />
              </div>
              <Link
                href="/contact"
                className="group flex items-center justify-center gap-2 w-full min-h-[52px] px-4 rounded-xl bg-[#F59A16] hover:bg-[#e08a0b] text-[#0B2129] font-display text-base font-bold shadow-lg shadow-black/20 transition-colors"
              >
                Request a Quote
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.25} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ============ 3. Bottom bar ============ */}
      <div className="bg-[#0B2129] border-t border-[#2A4A55] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:justify-between items-center gap-4 text-[15px] text-[#E3EAED]">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Pajasa Apartments. All rights reserved.
            <Link href="/terms-and-conditions/" className={`ml-3 text-[13px] text-[#A9BAC0] underline-offset-2 hover:underline ${linkCls}`}>Privacy Policy</Link>
          </p>
          <div className="flex items-center gap-5 md:border-l md:border-[#2A4A55] md:pl-8">
            <span id="follow-bottom" className="font-display font-bold text-white">Follow Us</span>
            <SocialIcons labelledBy="follow-bottom" size="sm" />
          </div>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed right-5 bottom-5 z-50 px-4 py-2.5 rounded-xl bg-[#1A3A45] border border-[#F59A16] text-white text-[13px] pointer-events-none transition-opacity motion-reduce:transition-none ${
          toast ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {toast}
      </div>
    </footer>
  );
}

function FooterHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display text-[18px] font-bold text-white mb-7">
      {children}
      <span aria-hidden="true" className="block mt-3 h-1 w-24 rounded-full bg-[#F59A16]" />
    </h2>
  );
}

function PinIcon() {
  return (
    <svg className="mt-0.5 w-5 h-5 shrink-0 text-[#F59A16]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

function SocialIcons({ labelledBy, size, className = '' }: { labelledBy: string; size: 'sm' | 'lg'; className?: string }) {
  const box = size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const icon = size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';
  return (
    <ul aria-labelledby={labelledBy} className={`flex flex-wrap ${size === 'lg' ? 'gap-2.5' : 'gap-3'} ${className}`}>
      {SOCIALS.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={`PAJASA on ${s.name} (opens in new tab)`}
            className={`${box} rounded-full bg-[#1A3A45] text-white flex items-center justify-center hover:bg-[#F59A16] hover:text-[#0B2129] transition-colors`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className={`${icon} fill-current`}>
              <path d={s.d} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function CopyButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="shrink-0 h-10 px-3 rounded-lg bg-[#1A3A45] text-[#E3EAED] text-sm font-medium hover:bg-[#F59A16] hover:text-[#0B2129] cursor-pointer transition-colors"
    >
      Copy
    </button>
  );
}
