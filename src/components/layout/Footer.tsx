'use client';

// Footer in the approved "PAJASA Corporate Footer Redesign" layout:
// 1. Directory with tabs (Indian Cities / Services / Global Hubs), a filter box and
//    expandable area lists. Every link stays in the HTML so search engines can crawl it.
// 2. Brand + socials | Company links | Contact PAJASA (locations, direct desk, CTA, trust badge)
// 3. Legal bar
// Links point at this site's real URLs (from LOCATIONS_DATA), not the design's placeholders.

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Award, Globe2, LockKeyhole, Mail, Map, MapPin, Phone, Settings2, Star } from 'lucide-react';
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
  { label: 'All Properties', href: '/properties' },
  { label: 'Enterprise Booking Desk', href: '/corporate' },
  { label: 'Team PAJASA', href: '/about-us' }, // no team page yet
  { label: 'Contact Us', href: '/contact' },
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

const EMAIL = 'info@pajasaapartments.com';

const CITY_ORDER = [
  'Mumbai', 'Chennai', 'Noida', 'Vizag', 'Kochi', 'Nashik', 'Chandigarh',
  'Hyderabad', 'Kolkata', 'Goa', 'Pondicherry', 'Madurai', 'Rajkot',
  'Pune', 'New Delhi', 'Coimbatore', 'Trichy', 'Ahmedabad', 'Lucknow',
  'Bengaluru', 'Gurugram', 'Tirupati', 'Mangalore', 'Surat', 'Jaipur',
];
const featuredCities = CITY_ORDER.map((name) => CITY_GROUPS.find((g) => g.label === `Service Apartments in ${name}`)).filter((g): g is Group => Boolean(g));
const orderedCities = [...featuredCities, ...CITY_GROUPS.filter((g) => !featuredCities.includes(g))];
const directoryGroups = (key: TabKey, groups: Group[]) => key === 'cities' ? orderedCities : groups;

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
    <footer id="pajasa-footer" className="bg-[#071522] text-[#aebbc6] text-sm">
      {/* ============ 1. Directory ============ */}
      <div className="border-b border-white/10 bg-[radial-gradient(ellipse_at_50%_115%,rgba(211,125,26,0.10),transparent_45%),linear-gradient(120deg,#0b2030,#071725)] pt-10 pb-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#9baebb]">Explore our destinations</p>
          <div className="border-b border-white/10">
            <div
              role="tablist"
              aria-label="PAJASA directory: cities, services and global hubs"
              className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                    className={`inline-flex items-center gap-2 min-h-[45px] px-3 border-b-2 text-xs font-semibold uppercase whitespace-nowrap cursor-pointer transition-colors ${
                      on ? 'bg-[#ed941a]/10 text-[#f5ad54] border-[#f5a027]' : 'text-[#99aab7] border-transparent hover:text-white'
                    }`}
                  >
                    {t.key === 'cities' ? <Map size={14} /> : t.key === 'services' ? <Settings2 size={14} /> : <Globe2 size={14} />}
                    {t.label}
                  </button>
                );
              })}
            </div>

          </div>

          {/* All three panels are in the HTML (crawlable); only the active one is shown */}
          {TABS.map((t) => {
            const isActive = t.key === tab;
            const rows = directoryGroups(t.key, t.groups);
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
                  <ul className={`mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-0.5 items-start ${t.key === 'cities' ? 'lg:grid-flow-col lg:grid-rows-7' : ''}`}>
                    {rows.map((g) => {
                      const expanded = isActive && open === g.id;
                      return (
                        <li key={g.id} className="min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <Link href={g.href} className={`flex flex-1 items-center gap-1.5 min-w-0 py-1.5 text-[12px] text-[#d5dde3] ${linkCls}`}>
                              <MapPin size={13} className="shrink-0 text-[#91a5b2]" />
                              {g.label}
                            </Link>
                            {g.children.length > 0 && (
                              <button
                                type="button"
                                aria-expanded={expanded}
                                aria-controls={`areas-${g.id}`}
                                aria-label={`Show areas for ${g.label}`}
                                onClick={() => setOpen(expanded ? null : g.id)}
                                className={`shrink-0 w-5 h-8 text-xs cursor-pointer transition-transform motion-reduce:transition-none ${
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
      <div className="bg-[#08121f] py-11 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_0.8fr_1fr] gap-x-12 gap-y-10">
            {/* Column 1: Brand + socials */}
            <div>
              <Link href="/" aria-label="PAJASA Stay Solutions home" className="inline-block">
                <img
                  loading="lazy"
                  decoding="async"
                  src="https://dcdza1qr0mu11.cloudfront.net/uploads/wp/2024/11/pajasa_apartments.webp.webp"
                  alt="PAJASA Service Apartments"
                  className="h-16 w-auto object-contain"
                />
              </Link>
              <p className="mt-5 text-[16px] leading-6 text-[#aebbc6] max-w-[32ch]">
                Premium service apartments for business travel, relocation, and extended stays across India&apos;s premier corporate hubs.
              </p>
              <p className="mt-5 max-w-[25ch] font-display text-[15px] leading-6 font-bold uppercase text-[#e6a05d]">
                PAJASA | Your Extended Stay Partner
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-[13px]"><Star size={14} className="fill-[#f5a027] text-[#f5a027]" /> 4.8 Rating <span className="text-[#738493]">•</span> Trusted by 2,500+ Businesses</p>
              <span id="follow" className="block mt-5 font-display text-[14px] font-semibold uppercase text-white">
                Follow us
              </span>
              <SocialIcons labelledBy="follow" size="lg" className="mt-3" />
            </div>

            {/* Column 2: Quick links */}
            <nav aria-labelledby="h-company">
              <FooterHeading id="h-company">Quick Links</FooterHeading>
              <ul>
                {COMPANY.map((l) => (
                  <li key={l.label} className="border-b border-white/10 last:border-0">
                    <Link href={l.href} className={`flex items-center justify-between gap-3 py-2 text-[16px] text-[#e4e8eb] ${linkCls}`}>
                      {l.label}<ArrowRight size={17} className="shrink-0 text-[#9badb9]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 3: Contact */}
            <div aria-labelledby="h-contact">
              <FooterHeading id="h-contact">Contact PAJASA</FooterHeading>
              <p className="mb-3 text-[15px] font-semibold text-white">Get in Touch</p>
              <div className="flex items-center justify-between gap-3 mb-3 rounded-lg border border-[#2b4658] bg-[#102331] px-3">
                <a href="tel:+917738777602" className={`inline-flex items-center gap-3 min-h-10 font-display text-[17px] font-semibold tabular-nums text-white whitespace-nowrap ${linkCls}`}>
                  <Phone size={19} className="shrink-0 text-[#e6a05d]" />
                  <span>{PHONE}</span>
                </a>
                <CopyButton onClick={() => copy(PHONE, 'Phone number copied')} label="Copy phone number" />
              </div>
              <div className="flex items-center justify-between gap-3 mb-5 rounded-lg border border-[#2b4658] bg-[#102331] px-3">
                <a href={`mailto:${EMAIL}`} className={`inline-flex items-center gap-3 min-h-10 min-w-0 text-[17px] text-white ${linkCls}`}>
                  <Mail size={19} className="shrink-0 text-[#e6a05d]" />
                  {/* Wraps after the @ when the column is narrow, instead of cutting the address off */}
                  <span className="break-words">{EMAIL.split('@')[0]}@<wbr />{EMAIL.split('@')[1]}</span>
                </a>
                <CopyButton onClick={() => copy(EMAIL, 'Email address copied')} label="Copy email address" />
              </div>
              <Link
                href="/contact"
                className="group flex items-center justify-center gap-2 w-full min-h-[46px] px-4 rounded-lg bg-[#f5a027] hover:bg-[#e08a0b] text-[#101a20] font-display text-base font-bold shadow-lg shadow-black/20 transition-colors"
              >
                Request a Quote
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.25} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <p className="mt-2 text-center text-xs">Response within 15 minutes <span className="mx-1">•</span> 24/7 Corporate Support</p>
              <div className="mt-5 border-t border-white/10 pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]"><span className="flex items-center gap-2"><LockKeyhole size={16} /> Secure Booking</span><span className="flex items-center gap-2"><Award size={16} /> Verified Partner</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ 3. Bottom bar ============ */}
      <div className="bg-[#08121f] border-t border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center items-center gap-x-2 gap-y-1 text-center text-[11px] text-[#94a3af]">
          <span>© {new Date().getFullYear()} PAJASA Stay Solutions Pvt Ltd. All rights reserved.</span>
          <span>|</span><Link href="/terms-and-conditions/" className={linkCls}>Terms of Service</Link>
          <span>|</span><Link href="/sitemap_index.xml" className={linkCls}>Sitemap</Link>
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
      <span aria-hidden="true" className="block mt-2 h-0.5 w-10 bg-[#e6a05d]" />
    </h2>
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
