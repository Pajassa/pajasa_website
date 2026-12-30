import type { Metadata } from 'next';
import Link from 'next/link';
import { Building, Building2, Castle, Factory, Hotel, Landmark, Mail, MapPin, Palmtree, Phone, Warehouse } from 'lucide-react';
import { withSocial } from '@/lib/social';
import { JsonLd, breadcrumbLd } from '@/lib/seo';
import { GUEST_HOUSE_CITIES, GUEST_HOUSE_HUB, guestHousePath } from '@/data/guestHouseCities';
import { GuestHouseQuoteForm } from '@/components/guest-house/GuestHouseQuoteForm';

// India-wide guest house management page, from the approved Google Sites draft.
// The "Locations We Service" cards link to the city pages under this path.

const PHONE = '+91 77387 77602';
const PHONE_HREF = 'tel:+917738777602';
const EMAIL = 'info@pajasaapartments.com';

const img = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const IMAGES = {
  hero: img('photo-1581578731548-c64695cc6952', 1600),
  about: img('photo-1560448204-e02f11c3d0e2', 1000),
  admin: img('photo-1503387762-592deb58ef4e', 800),
  housekeeping: img('photo-1581578731548-c64695cc6952', 800),
  maintenance: img('photo-1621905251189-08b45d6a269e', 800),
  highlight: img('photo-1522708323590-d24dbb6b0267', 900),
};

/** Areas shown on each city's location card (draft wording; Goa was not in the draft). */
const CITY_CARD: Record<string, { note: string; icon: typeof Building2 }> = {
  mumbai: { note: 'BKC, Andheri, Powai & Navi Mumbai', icon: Building2 },
  'new-delhi': { note: 'South Delhi, Gurgaon & Noida NCR', icon: Landmark },
  pune: { note: 'Hinjewadi, Baner, Magarpatta & Viman Nagar', icon: Factory },
  bengaluru: { note: 'Whitefield, Koramangala & Indiranagar', icon: Building },
  hyderabad: { note: 'HITEC City, Gachibowli & Jubilee Hills', icon: Castle },
  chennai: { note: 'OMR, Guindy, T. Nagar & Adyar', icon: Hotel },
  ahmedabad: { note: 'SG Highway, Prahlad Nagar & Navrangpura', icon: Warehouse },
  goa: { note: 'Panaji, Porvorim, Verna & Margao', icon: Palmtree },
};

const CITY_NAMES = GUEST_HOUSE_CITIES.map((c) => c.name);
const cityList = `${CITY_NAMES.slice(0, -1).join(', ')}, and ${CITY_NAMES.at(-1)}`;

export const metadata: Metadata = withSocial(
  {
    title: { absolute: 'Guest House Management Company in India | PAJASA' },
    description: `End-to-end guest house management services by PAJASA: booking coordination, housekeeping, maintenance and hospitality support across ${cityList}.`,
    alternates: { canonical: GUEST_HOUSE_HUB },
  },
  { path: GUEST_HOUSE_HUB, images: [IMAGES.hero] },
);

const h2 = 'text-3xl sm:text-4xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight';
const h3Block = 'text-2xl sm:text-3xl font-extrabold text-[#3F3F3F] tracking-tight';
const body = 'text-sm sm:text-base text-[#555555] leading-relaxed';
const bar = 'w-12 h-1 bg-[#F59A16] rounded-full';
const btn = 'inline-flex items-center justify-center rounded-full bg-[#F59A16] hover:bg-[#E08905] text-[#1E3A4C] text-sm font-bold shadow-sm transition-colors';
const eyebrow = 'text-[11px] font-bold uppercase tracking-widest text-[#F59A16]';
const strong = 'text-[#3F3F3F] font-semibold';

const serviceCards = [
  {
    title: 'Guest House Administration',
    image: IMAGES.admin,
    alt: 'Guest house administration and reservation coordination',
    items: ['Booking & Reservation Coordination', 'Check-in & Check-out Management', 'Billing, Bookkeeping & Reporting', 'Guest Inquiry & Helpdesk Support'],
  },
  {
    title: 'Housekeeping & Hospitality',
    image: IMAGES.housekeeping,
    alt: 'Housekeeping and hospitality cleaning staff',
    items: ['Daily Room Cleaning & Linen Care', 'Meal Services', 'Toiletries & Grocery Replenishment', 'Front Desk & Guest Relations'],
  },
  {
    title: 'Maintenance & Repairs',
    image: IMAGES.maintenance,
    alt: 'Preventive property maintenance and repairs',
    items: ['Preventive Property Maintenance', 'Electrical, Plumbing & HVAC Checks', 'Deep Cleaning, Carpet & Chair Care', 'Pest Control & Sanitization'],
  },
];

const serviceLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Guest House Management in India',
  serviceType: 'Corporate guest house management',
  provider: { '@id': 'https://www.pajasaapartments.com/#organization' },
  areaServed: GUEST_HOUSE_CITIES.map((c) => ({ '@type': 'City', name: c.name })),
  url: `https://www.pajasaapartments.com${GUEST_HOUSE_HUB}`,
};

export default function GuestHouseManagementPage() {
  return (
    <div className="bg-white text-[#555555]">
      <JsonLd data={[breadcrumbLd([['Home', '/'], ['Services', '/services/'], ['Guest House Management', GUEST_HOUSE_HUB]]), serviceLd]} />

      {/* 1. Hero */}
      <section className="relative w-full overflow-hidden bg-[#1E2229] text-white">
        <img src={IMAGES.hero} alt="PAJASA professional guest house management team" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center opacity-35" />
        <div className="absolute inset-0 bg-linear-to-r from-[#181B20]/95 via-[#181B20]/80 to-[#181B20]/65" />
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[10px_10px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20 sm:pt-44 sm:pb-28 lg:pb-32">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 font-semibold mb-6">
            <Link href="/" className="hover:text-[#F59A16]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services/" className="hover:text-[#F59A16]">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white" aria-current="page">Guest House Management</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
              Guest House Management<br />
              Company by <span className="text-[#F59A16]">PAJASA</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Looking for a professional guest house management company in India? PAJASA offers end-to-end guest house management services designed to streamline daily operations, enhance guest experiences, and maintain well-managed accommodation through reliable housekeeping, maintenance, booking coordination, and hospitality support.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className={`${btn} px-7 py-3`}>Get Free Quote</a>
              <a href="#services" className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/40 text-sm font-semibold backdrop-blur-sm transition-colors">
                Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="w-10 h-1 bg-[#F59A16] rounded-full" />
            <h2 className={h2}>Guest House Management Services in India</h2>
            <div className={`space-y-4 ${body}`}>
              <p>
                Running a guest house involves coordinating reservations, maintaining property standards, managing housekeeping, and ensuring guest satisfaction. PAJASA provides comprehensive guest house management services, helping businesses maintain comfortable, organised, and professionally managed accommodation for employees, corporate guests, and business travellers.
              </p>
              <p>
                Our team works closely with property owners and corporate clients to ensure smooth day-to-day operations. From booking coordination and guest relations to housekeeping, preventive maintenance, and quality control, PAJASA tailors its management solutions to each property’s operational requirements. Whether managing a corporate guest house or an employee accommodation facility, we focus on efficient operations, consistent service standards, and a comfortable guest experience.
              </p>
            </div>
            <div className="pt-2">
              <a href="#services" className={`${btn} px-7 py-2.5`}>Our Services</a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-[0_14px_34px_-12px_rgba(15,23,42,0.14)] border border-[#EFEAE0] aspect-4/3 bg-slate-100">
              <img src={IMAGES.about} alt="Modern corporate guest house living space interior" loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services we offer */}
      <section id="services" className="scroll-mt-24 py-16 lg:py-20 bg-[#FAFAF8] border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className={h2}>Guest House Management Services We Offer</h2>
            <div className={`${bar} mt-3`} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {serviceCards.map((card) => (
              <div key={card.title} className="bg-white rounded-2xl overflow-hidden border border-[#EFEAE0] shadow-[0_8px_28px_rgba(15,23,42,0.05)] flex flex-col h-full transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(15,23,42,0.12)]">
                <div className="h-52 w-full overflow-hidden bg-slate-100">
                  <img src={card.image} alt={card.alt} loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#3F3F3F] mb-3">{card.title}</h3>
                  <ul className="list-disc list-outside pl-5 space-y-2 text-sm text-[#555555] marker:text-[#F59A16]">
                    {card.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Locations: each card opens that city's page */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} mb-10`}>Locations We Service</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {GUEST_HOUSE_CITIES.map((c) => {
              const card = CITY_CARD[c.slug] ?? { note: c.coverage, icon: MapPin };
              const Icon = card.icon;
              return (
                <li key={c.slug}>
                  <Link
                    href={guestHousePath(c.slug)}
                    aria-label={`Guest house management in ${c.name}: ${card.note}`}
                    className="group relative h-full bg-white border border-[#F59A16]/40 hover:border-[#F59A16] hover:shadow-md rounded-md px-5 pt-7 pb-9 text-center flex flex-col items-center transition"
                  >
                    <span className="w-16 h-16 rounded-full bg-[#FFF7EB] flex items-center justify-center mb-4 text-[#3F3F3F] group-hover:text-[#D67800] transition-colors">
                      <Icon className="w-8 h-8" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="text-xs text-[#555555] leading-relaxed">{card.note}</span>
                    <span className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 bg-[#F59A16] group-hover:bg-[#E08905] text-[#1E3A4C] text-xs font-bold px-6 py-1.5 rounded-sm whitespace-nowrap shadow-sm transition-colors">
                      {c.name}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. Editorial + highlight card */}
      <section className="pt-16 pb-12 lg:pt-20 lg:pb-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7">
            <div className="mb-5">
              <p className={`${eyebrow} mb-2`}>Guesthouse Management Services by PAJASA</p>
              <h2 className={h2}>Guest House Management Services</h2>
              <div className={`${bar} mt-3`} />
            </div>
            <div className={`space-y-4 ${body}`}>
              <p>
                PAJASA Apartments specializes in guest house management services. We offer a variety of features and amenities to ensure our guest houses meet the needs of every guest and employee. PAJASA Apartments provides guest house management services in multiple cities. You have corporate rental apartments, and your employee has just arrived at your office in another town to work there for the next month. But they should have packed soap, shampoo, towels, and other essentials. What do you do? Do you go to the store and waste valuable time and money buying things? Or do you call the property management company and ask them to stock the guest house with all the necessary items?
              </p>
              <p>
                If you choose the latter, you’re not alone. More and more corporate rental guests are opting for guest house management services where the company provides them with everything they need for their stay. From groceries to activities, guest house management companies take care of everything so guests can relax and focus on their work. Below we explain the benefits of using guest house management services and why they are becoming increasingly popular with corporate guests.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl overflow-hidden border border-[#EFEAE0] shadow-[0_12px_32px_-12px_rgba(15,23,42,0.1)] flex flex-col h-full">
              <div className="relative flex-1 min-h-40 max-h-52.5 overflow-hidden bg-slate-100">
                <img src={IMAGES.highlight} alt="Modern corporate serviced apartment and guest house interior" loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#3F3F3F] text-xs font-bold shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#F59A16]" />
                  Guest house management company
                </span>
              </div>
              <div className="p-5 space-y-3 shrink-0 mt-auto">
                <h3 className="text-base font-bold text-[#3F3F3F]">Key Stay Highlights</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[#555555]">
                  {['Housekeeping & Hygiene', 'Catering & Pantry', '24/7 Maintenance & Security', 'Pan-India Presence'].map((h) => (
                    <li key={h} className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#F59A16] shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`${btn} w-full px-5 py-2`}>Request Free Quote</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Editorial blocks (H3 under "Guest House Management Services", as in the draft) */}
      <section className="pt-6 pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3">
            <h3 className={h3Block}>Services Offered by PAJASA</h3>
            <p className={body}>Guest house management companies offer many services. Some of the most popular services include:</p>
            <div className={`space-y-3 ${body}`}>
              <p><strong className={strong}>1. Guest House Administration:</strong> This service includes all the administrative tasks associated with running a guest house, such as bookkeeping, managing reservations, and dealing with customer inquiries.</p>
              <p><strong className={strong}>2. Guest House Maintenance:</strong> This service covers all the maintenance tasks necessary to keep a guest house in good condition, such as cleaning, repairs, and landscaping.</p>
              <p><strong className={strong}>3. Guest House Security:</strong> This service helps guest houses keep their guests safe by providing security personnel and implementing security measures such as CCTV cameras and access control systems.</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className={h3Block}>What is a Guest House?</h3>
            <p className={body}>
              When most people think of a guest house, they envision a small, standalone home separate from the primary residence. Guest houses can host corporate guests, provide temporary housing for employees and family members, or even be rented out to generate income.
            </p>
            <p className="text-sm sm:text-base text-[#3F3F3F] font-semibold">There are a few key points to keep in mind when it comes to guest houses:</p>
            <ul className={`list-disc pl-6 space-y-1.5 marker:text-[#F59A16] ${body}`}>
              <li>They should be located close to the primary residence and office so guests can easily access amenities and assistance if needed.</li>
              <li>Guest houses should be well-equipped and comfortable, with all the necessary amenities to make their stay pleasant.</li>
              <li>It’s essential to have a clear set of rules and expectations for guests to avoid misunderstandings or problems.</li>
            </ul>
            <p className={body}>
              If you’re considering using a guest house for your employees, there are a few things to keep in mind. First, you’ll need to obtain proper permits from the residential society and other approvals. Next, you’ll need to factor in the rental cost and the cost of hiring a guest house management company. Finally, you’ll want to consider how you will manage the property: a professional guest house management company can take care of all the guest house work so you can host guests without any worries.
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <h3 className={h3Block}>The Benefits of Guest House Management Services</h3>
              <p className={`${eyebrow} mt-1`}>Benefits of Guest House Management by PAJASA</p>
            </div>
            <p className={body}>
              The advantages of having a guest house are numerous. The most obvious benefit of a guest house to a company is that it can provide extra cost savings. A guest house can also give guests a homely feel. A guest house can be the perfect solution if employees frequently stay with you. It can also accommodate larger groups, such as when hosting a meeting.
            </p>
            <p className={body}>
              Another benefit of owning a guest house is that it can offer more privacy and independence than staying in a hotel. If you value your employees’ privacy and want more control over their stay, a company guest house can be an ideal solution. You can also customize the space to suit your needs and taste, which is often impossible in a hotel room.
            </p>
            <p className={body}>
              If you are considering renting out your guest house, keep a few things in mind. First, you must ensure that the space is up to code and meets all safety requirements. You should also consider whether you wish to manage the property yourself or work with a company to do it for you. Both options have pros and cons, so it’s essential to analyze them carefully before deciding.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className={h3Block}>How to Choose a Guest House Management Company</h3>
            <p className={body}>
              There are a few points to consider when choosing a guest house management company. The size and location of your guest house, the type of services you need, and your budget are all critical factors.
            </p>
            <p className={body}>
              Your guest house size is the most crucial point to consider. If you have a small guest house, you may only need some of the services that a larger property would require. A management company that specializes in small properties may be a good option for you.
            </p>
            <p className={body}>
              The location of your guest house is also essential. If your property is in a remote area, you will want to ensure that the management company has experience managing properties in similar locations. The type of services you need will also affect your decision. Some companies offer full-service management, while others only provide essential services. Be sure to ask what types of services are included in the package you are considering.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className={h2}>PAJASA Guest House Management Company</h2>
            <p className={body}>
              PAJASA is a professional guest house management company offering end-to-end solutions for corporate guest houses, business accommodation and managed residential properties across India. We handle guest bookings, reservation coordination, housekeeping, property maintenance, guest support and day-to-day operations to ensure smooth and efficient management. Our structured approach helps businesses maintain well-managed accommodation, improve guest experiences and reduce administrative responsibilities. From managing corporate stays to coordinating property operations, PAJASA delivers reliable hospitality management solutions tailored to your organisation’s requirements.
            </p>
          </div>

          <div className="rounded-xl bg-[#FFF7EB] border border-[#F59A16]/40 p-6 sm:p-8">
            <h3 className="text-lg sm:text-xl font-bold text-[#3F3F3F] mb-4 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59A16]" />
              PAJASA USP
            </h3>
            <ul className={`space-y-2.5 list-disc pl-5 marker:text-[#F59A16] ${body}`}>
              <li>Corporate guest house management services by PAJASA can take care of all the aspects of running a guest house, such as housekeeping, catering, laundry, administration, and maintenance.</li>
              <li>Our corporate guest house management services can also offer you various features and amenities, such as groceries, activities, and Wi-Fi, to make your stay more enjoyable and productive.</li>
              <li>PAJASA corporate guest house management services can help you save time and money by avoiding the hassle of managing the property yourself or renting a hotel room.</li>
              <li>Our corporate guest house management services are available in multiple cities across India, including {cityList}.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Quote */}
      <section id="contact" className="scroll-mt-24 py-16 lg:py-20 bg-[#FAFAF8] border-t border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className={`${eyebrow} mb-2`}>Get in Touch</p>
              <h2 id="quote-heading" className={h2}>Request a Free Quote</h2>
              <p className={`${body} mt-3`}>
                Partner with PAJASA for reliable, compliant, and cost-efficient guest house management across {cityList}.
              </p>
            </div>
            <ul className="space-y-4 pt-1">
              {[
                { icon: MapPin, title: 'Head Office', content: <span>Mumbai</span> },
                { icon: Phone, title: 'Phone & Support', content: <a href={PHONE_HREF} className="hover:text-[#F59A16] transition-colors">{PHONE}</a> },
                { icon: Mail, title: 'Email Enquiries', content: <a href={`mailto:${EMAIL}`} className="hover:text-[#F59A16] transition-colors">{EMAIL}</a> },
              ].map(({ icon: Icon, title, content }) => (
                <li key={title} className="flex items-center gap-4 p-4 rounded-xl bg-white border border-[#EFEAE0] shadow-sm">
                  <span className="w-10 h-10 rounded-lg bg-[#FFF7EB] text-[#F59A16] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#3F3F3F]">{title}</p>
                    <p className="text-xs sm:text-sm text-[#555555]">{content}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#EFEAE0] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.08)] p-6 sm:p-8">
              <GuestHouseQuoteForm localities={CITY_NAMES} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
