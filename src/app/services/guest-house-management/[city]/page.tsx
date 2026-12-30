import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Building, Building2, Castle, Factory, Hotel, Landmark, Mail, MapPin, Phone, Warehouse } from 'lucide-react';
import { withSocial } from '@/lib/social';
import { JsonLd, breadcrumbLd } from '@/lib/seo';
import { GUEST_HOUSE_CITIES, GUEST_HOUSE_HUB, guestHouseCityBySlug, guestHousePath } from '@/data/guestHouseCities';
import { GuestHouseQuoteForm } from '@/components/guest-house/GuestHouseQuoteForm';

// Only the cities in GUEST_HOUSE_CITIES exist; anything else is a 404
export const dynamicParams = false;
export const generateStaticParams = () => GUEST_HOUSE_CITIES.map((c) => ({ city: c.slug }));

interface Props {
  params: Promise<{ city: string }>;
}

const PHONE = '+91 77387 77602';
const PHONE_HREF = 'tel:+917738777602';
const EMAIL = 'info@pajasaapartments.com';

const img = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const IMAGES = {
  hero: img('photo-1581578731548-c64695cc6952', 1600),
  about: img('photo-1502672260266-1c1ef2d93688', 1000),
  admin: img('photo-1454165804606-c3d57bc86b40', 800),
  housekeeping: img('photo-1582719478250-c89cae4dc85b', 800),
  maintenance: img('photo-1621905251189-08b45d6a269e', 800),
  highlight: img('photo-1522708323590-d24dbb6b0267', 900),
};

const AREA_ICONS = [Building2, Factory, Building, Landmark, Hotel, Warehouse, Castle, MapPin];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = guestHouseCityBySlug((await params).city);
  if (!city) return {};
  const path = guestHousePath(city.slug);
  return withSocial(
    {
      title: { absolute: `Guest House Management Company in ${city.name} | PAJASA` },
      description: `End-to-end corporate guest house management services in ${city.name} across ${city.coverage}.`,
      alternates: { canonical: path },
    },
    { path, images: [IMAGES.hero] },
  );
}

const h2 = 'text-3xl sm:text-4xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight';
const h2Small = 'text-2xl sm:text-3xl font-extrabold text-[#3F3F3F] tracking-tight';
const body = 'text-sm sm:text-base text-[#555555] leading-relaxed';
const bar = 'w-12 h-1 bg-[#F59A16] rounded-full';
const btn = 'inline-flex items-center justify-center rounded-full bg-[#F59A16] hover:bg-[#E08905] text-[#1E3A4C] text-sm font-bold shadow-sm transition-colors';
const eyebrow = 'text-[11px] font-bold uppercase tracking-widest text-[#F59A16]';

export default async function GuestHouseCityPage({ params }: Props) {
  const city = guestHouseCityBySlug((await params).city);
  if (!city) notFound();
  const { name } = city;
  const path = guestHousePath(city.slug);

  const serviceCards = [
    {
      title: 'Guest House Administration',
      image: IMAGES.admin,
      alt: 'Guest house administration and corporate booking management',
      items: ['Booking & Reservation Coordination', 'Check-in & Check-out Management', 'Billing, Bookkeeping & Reporting', 'Guest Inquiry & Helpdesk Support'],
    },
    {
      title: 'Housekeeping & Hospitality',
      image: IMAGES.housekeeping,
      alt: `Daily housekeeping and hospitality services in ${name}`,
      items: ['Daily Room Cleaning & Linen Care', 'Meal Services', 'Toiletries & Grocery Replenishment', 'Front Desk & Guest Relations'],
    },
    {
      title: 'Maintenance & Repairs',
      image: IMAGES.maintenance,
      alt: 'Guest house maintenance and electrical repair services',
      items: ['Preventive Property Maintenance', 'Electrical, Plumbing & HVAC Checks', 'Deep Cleaning, Carpet & Chair Care', 'Pest Control & Sanitization'],
    },
  ];

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Guest House Management in ${name}`,
    serviceType: 'Corporate guest house management',
    provider: { '@id': 'https://www.pajasaapartments.com/#organization' },
    areaServed: { '@type': 'City', name },
    url: `https://www.pajasaapartments.com${path}`,
  };

  return (
    <div className="bg-white text-[#555555]">
      <JsonLd data={[breadcrumbLd([['Home', '/'], ['Services', '/services/'], ['Guest House Management', GUEST_HOUSE_HUB], [name, path]]), serviceLd]} />

      {/* 1. Hero */}
      <section className="relative w-full overflow-hidden bg-[#1E2229] text-white">
        <img src={IMAGES.hero} alt={`Professional housekeeping and guest house management in ${name}`} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center opacity-35" />
        <div className="absolute inset-0 bg-linear-to-r from-[#181B20]/95 via-[#181B20]/80 to-[#181B20]/65" />
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[10px_10px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20 sm:pt-44 sm:pb-28 lg:pb-32">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 font-semibold mb-6">
            <Link href="/" className="hover:text-[#F59A16]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services/" className="hover:text-[#F59A16]">Services</Link>
            <span className="mx-2">/</span>
            <Link href={GUEST_HOUSE_HUB} className="hover:text-[#F59A16]">Guest House Management</Link>
            <span className="mx-2">/</span>
            <span className="text-white" aria-current="page">{name}</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
              Guest House Management<br />
              Company in <span className="text-[#F59A16]">{name}</span> | PAJASA
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Looking for a professional guest house management company in {name}? PAJASA offers end-to-end corporate guest house management services across {city.heroAreas}—streamlining daily operations, housekeeping, maintenance, booking coordination, and hospitality support.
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
            <h2 className={h2}>Guest House Management Services in {name}</h2>
            <div className={`space-y-4 ${body}`}>
              <p>
                Running a corporate guest house in {name} involves coordinating reservations, maintaining high property standards, managing daily housekeeping, and ensuring guest satisfaction across bustling commercial hubs. PAJASA provides comprehensive guest house management services, helping businesses maintain comfortable, organised, and professionally managed accommodation for employees, expats, and business travellers near {city.aboutAreas}.
              </p>
              <p>
                Our dedicated {name} operations team works closely with property owners and corporate clients to ensure smooth day-to-day operations. From booking coordination and guest relations to housekeeping, preventive maintenance, and quality control, PAJASA tailors its management solutions to each property’s operational requirements—delivering consistent service standards and a seamless stay experience.
              </p>
            </div>
            <div className="pt-2">
              <a href="#services" className={`${btn} px-7 py-2.5`}>Our Services</a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-[0_14px_34px_-12px_rgba(15,23,42,0.14)] border border-[#EFEAE0] aspect-4/3 bg-slate-100">
              <img src={IMAGES.about} alt={`Furnished corporate guest house living room in ${name}`} loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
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

      {/* 4. Locations */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} mb-10`}>{name} Locations We Service</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {city.areas.map((area, i) => {
              const Icon = AREA_ICONS[i % AREA_ICONS.length];
              return (
                <li key={area.name} className="relative bg-white border border-[#F59A16]/40 hover:border-[#F59A16] rounded-md px-5 pt-7 pb-9 text-center flex flex-col items-center transition-colors">
                  <span className="w-16 h-16 rounded-full bg-[#FFF7EB] flex items-center justify-center mb-4 text-[#3F3F3F]">
                    <Icon className="w-8 h-8" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <p className="text-xs text-[#555555] leading-relaxed">{area.note}</p>
                  <span className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 bg-[#F59A16] text-[#1E3A4C] text-xs font-bold px-6 py-1.5 rounded-sm whitespace-nowrap shadow-sm">
                    {area.name}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className={`${body} mt-12`}>
            Looking for a furnished stay instead?{' '}
            <Link href={`/in/${city.slug}/`} className="font-semibold text-[#3F3F3F] underline decoration-[#F59A16] underline-offset-4 hover:text-[#F59A16]">
              Browse service apartments in {name}
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 5. Editorial + highlight card */}
      <section className="pt-16 pb-12 lg:pt-20 lg:pb-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7">
            <div className="mb-5">
              <p className={`${eyebrow} mb-2`}>Guesthouse Management Services in {name}</p>
              <h2 className={h2}>Guest House Management Services</h2>
              <div className={`${bar} mt-3`} />
            </div>
            <div className={`space-y-4 ${body}`}>
              <p>
                PAJASA Apartments specializes in corporate guest house management services across {name}. We offer a wide variety of features and amenities to ensure our managed guest houses meet the expectations of every visiting guest and employee. Imagine your employee has just arrived at your {city.officeAreas} office for a month-long assignment. Should they have to pack soap, shampoo, towels, and daily essentials—or should your admin team waste valuable time shopping and coordinating vendors? Instead, a dedicated guest house management company stocks and maintains the residence before check-in.
              </p>
              <p>
                More and more corporate teams in {name} are opting for professional guest house management services where every stay requirement is handled seamlessly. From groceries and daily housekeeping to preventive repairs and meal services, PAJASA takes care of every operational detail so your employees can stay productive and feel at home throughout their business trip.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl overflow-hidden border border-[#EFEAE0] shadow-[0_12px_32px_-12px_rgba(15,23,42,0.1)] flex flex-col h-full">
              <div className="relative flex-1 min-h-40 max-h-52.5 overflow-hidden bg-slate-100">
                <img src={IMAGES.highlight} alt={`Managed corporate guest house apartment in ${name}`} loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#3F3F3F] text-xs font-bold shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#F59A16]" />
                  Guest House Management Company in {name}
                </span>
              </div>
              <div className="p-5 space-y-3 shrink-0 mt-auto">
                <h3 className="text-base font-bold text-[#3F3F3F]">Key Stay Highlights</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[#555555]">
                  {['Housekeeping & Hygiene', 'Catering & Pantry', '24/7 Maintenance & Security', `${name}-Wide Presence`].map((h) => (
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

      {/* 6. Editorial blocks */}
      <section className="pt-6 pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3">
            <h2 className={h2Small}>Services Offered by PAJASA in {name}</h2>
            <p className={body}>Guest house management companies in {name} offer a comprehensive range of operational services. Some of the most popular services include:</p>
            <div className={`space-y-3 ${body}`}>
              <p>
                <strong className="text-[#3F3F3F] font-semibold">1. Guest House Administration:</strong> This service includes all the administrative tasks associated with running a corporate guest house in {name}, such as bookkeeping, managing reservations, check-in/check-out coordination, monthly MIS reporting, and dealing with guest inquiries.
              </p>
              <p>
                <strong className="text-[#3F3F3F] font-semibold">2. Guest House Maintenance:</strong> This service covers all preventive and on-call maintenance tasks necessary to keep a guest house in top condition, including deep cleaning, electrical and plumbing repairs, HVAC servicing, and appliance upkeep.
              </p>
              <p>
                <strong className="text-[#3F3F3F] font-semibold">3. Guest House Security:</strong> This service helps corporate guest houses keep guests safe by coordinating verified personnel, visitor registration logs, and society-compliant access control systems across {name} residential complexes.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className={h2Small}>What is a Guest House?</h2>
            <p className={body}>
              When most businesses in {name} think of a guest house, they envision a well-furnished apartment or standalone residence reserved exclusively for corporate guests, visiting teams, and relocating employees.
            </p>
            <p className="text-sm sm:text-base text-[#3F3F3F] font-semibold">There are a few key points to keep in mind when it comes to corporate guest houses in {name}:</p>
            <ul className={`list-disc pl-6 space-y-1.5 marker:text-[#F59A16] ${body}`}>
              <li>They should be located close to your {name} office so guests can easily commute to {city.officeAreas}.</li>
              <li>Guest houses should be well-equipped and comfortable, with high-speed Wi-Fi, kitchen facilities, and daily housekeeping.</li>
              <li>It’s essential to have a clear set of house rules and operational SOPs for guests and staff to avoid misunderstandings or issues.</li>
            </ul>
            <p className={body}>
              If you’re considering setting up a guest house for your employees in {name}, there are a few things to keep in mind. {city.setupNote} Finally, partnering with a professional guest house management company ensures every day-to-day responsibility is handled smoothly without administrative worries.
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <h2 className={h2Small}>The Benefits of Guest House Management Services</h2>
              <p className={`${eyebrow} mt-1`}>Benefits of Guest House Management by PAJASA</p>
            </div>
            <p className={body}>
              The advantages of running a professionally managed corporate guest house in {name} are numerous. {city.cityNote} A dedicated guest house also delivers a homely, comfortable atmosphere and accommodates larger project teams during training sessions or client visits.
            </p>
            <p className={body}>
              Another key benefit is greater privacy and independence than a standard hotel room. For senior executives, expats, and long-stay employees who value space, living areas, and customized meal preferences, a managed corporate guest house offers complete flexibility tailored to your company’s standards.
            </p>
            <p className={body}>
              If you are planning to lease or operate a guest house in {name}, ensure the property meets local safety, fire-readiness, and society compliance standards. Working with an experienced operator like PAJASA simplifies compliance while keeping service quality consistently high.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className={h2Small}>How to Choose a Guest House Management Company in {name}</h2>
            <p className={body}>
              A few critical factors should guide your decision when choosing a guest house management company in {name}: the size and location of your guest house, the scope of services required, and your monthly operating budget.
            </p>
            <p className={body}>
              Proximity to {name}’s major business districts—such as {city.chooseAreas}—is equally important. A partner with established on-ground teams in these micro-markets can respond faster to maintenance requests, linen rotations, and guest arrivals.
            </p>
            <p className={body}>
              Finally, evaluate the scope of services included in your management package. Some providers cover only basic cleaning, while PAJASA delivers full-service management spanning housekeeping, meal services, preventive maintenance, administration, and transparent monthly reporting.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className={h2Small}>PAJASA Guest House Management Company in {name}</h2>
            <p className={body}>
              PAJASA is a professional guest house management company offering end-to-end solutions for corporate guest houses, business accommodation, and managed residential properties across {name}. We handle guest bookings, reservation coordination, housekeeping, property maintenance, guest support, and day-to-day operations to ensure smooth and efficient management. Our structured approach helps businesses maintain well-managed accommodation, improve guest experiences, and reduce administrative responsibilities across {city.coverage}.
            </p>
          </div>

          <div className="rounded-xl bg-[#FFF7EB] border border-[#F59A16]/40 p-6 sm:p-8">
            <h3 className="text-lg sm:text-xl font-bold text-[#3F3F3F] mb-4 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59A16]" />
              PAJASA USP
            </h3>
            <ul className={`space-y-2.5 list-disc pl-5 marker:text-[#F59A16] ${body}`}>
              <li>Corporate guest house management services by PAJASA cover every aspect of daily operations—including housekeeping, catering, laundry, administration, and preventive maintenance.</li>
              <li>Our corporate guest house services provide essential amenities such as groceries, high-speed Wi-Fi, and responsive guest support to make every stay comfortable and productive.</li>
              <li>PAJASA helps {name} enterprises save significant time and operating costs compared to managing properties internally or booking expensive corporate hotels.</li>
              <li>Consistent on-ground coverage across {city.coverage}.</li>
            </ul>
          </div>

          <nav aria-label="Guest house management in other cities" className="pt-2">
            <p className="text-sm font-semibold text-[#3F3F3F] mb-3">Guest house management in other cities</p>
            <ul className="flex flex-wrap gap-2">
              {GUEST_HOUSE_CITIES.filter((c) => c.slug !== city.slug).map((c) => (
                <li key={c.slug}>
                  <Link href={guestHousePath(c.slug)} className="inline-block rounded-md border border-[#EFEAE0] bg-[#FAFAF8] px-3 py-1.5 text-sm text-[#3F3F3F] transition-colors hover:border-[#F59A16] hover:text-[#D67800]">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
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
                Partner with PAJASA for reliable, compliant, and cost-efficient guest house management across {name}—including {city.coverage}.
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
              <GuestHouseQuoteForm cityName={name} localities={city.localities} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
