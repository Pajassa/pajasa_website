import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight, BarChart3, Building, Camera, Check, CheckCircle2, Landmark, Laptop, MessageSquare, Palmtree, Sparkles, TrendingUp, Wrench, X,
} from 'lucide-react';
import { withPageSeo } from '@/lib/pageSeo';
import { withSocial } from '@/lib/social';
import { JsonLd, breadcrumbLd } from '@/lib/seo';
import { PropertyAssessmentForm } from '@/components/airbnb/PropertyAssessmentForm';

// Airbnb management page, from the approved Google Sites draft (wording kept as written).

const PATH = '/services/airbnb-management/';
const HERO = 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80';

const base: Metadata = withSocial(
  {
    title: { absolute: 'Airbnb Management Company | PAJASA' },
    description:
      'Airbnb and short-term rental management by PAJASA: listing creation, dynamic pricing, guest support, housekeeping and maintenance in Mumbai, Goa, Pune, Bangalore, Jaipur and Dubai.',
    alternates: { canonical: PATH },
  },
  { path: PATH, images: [HERO] },
);

export const generateMetadata = () => withPageSeo('services/airbnb-management', base);

const STRESS_FREE = [
  ['Single Point of Accountability', 'Listing, cleaning, maintenance, and reporting unified in one team.'],
  ['Hospitality-First Standards', 'Trained staff applying serviced-apartment discipline to every turnover.'],
  ['Transparent Owner Reporting', 'Clear monthly visibility into bookings, occupancy, and payouts.'],
  ['Flexible Management Tiers', 'Choose Basic, Core, or Pro based on how hands-off you want to be.'],
];

const SERVICES = [
  { icon: Camera, title: 'Listing Creation & Staging', text: 'Editorial photography, high-converting copy, and amenity presentation across booking channels.' },
  { icon: TrendingUp, title: 'Dynamic Pricing & Yield', text: 'Market-aware rate adjustments for corporate demand, weekends, seasonality, and extended stays.' },
  { icon: MessageSquare, title: 'Guest Screening & Support', text: 'Responsive messaging, booking coordination, check-in guidance, and 24/7 traveler assistance.' },
  { icon: Sparkles, title: 'Hotel-Grade Housekeeping', text: 'Standardized turnovers, fresh linens, curated amenities, and post-stay inspection checklists.' },
  { icon: Wrench, title: 'Preventive Maintenance', text: 'Timely repairs, appliance servicing, and local vendor coordination to safeguard property value.' },
  { icon: BarChart3, title: 'Transparent Owner Reporting', text: 'Clear monthly visibility into occupancy, payouts, reviews, and operational performance.' },
];

const BENEFITS = [
  ['Improved Rental Income Potential', 'Dynamic pricing, seasonal adjustments, and listing optimisation help maximise revenue without leaving dates underpriced.'],
  ['Save Time and Effort', 'End-to-end coordination covers inquiries, turnovers, maintenance, and owner reporting so you stay hands-off.'],
  ['Better Guest Experience', 'Prompt communication, hotel-grade cleanliness, and smooth check-ins drive stronger reviews and repeat bookings.'],
  ['Professional Expertise and Market Insights', 'Local demand tracking, competitor benchmarking, and channel positioning keep your property competitive year-round.'],
  ['Hassle-Free Property Management', 'Vetted vendors, preventive upkeep, and clear escalation protocols protect your asset with minimal day-to-day friction.'],
];

const WHY = [
  ['Professional Property Management Expertise', 'PAJASA brings experience in property management and accommodation solutions, helping streamline essential rental operations while maintaining property standards and guest satisfaction.'],
  ['End-to-End Operational Support', 'Managing a rental property involves several responsibilities, from booking coordination and guest communication to housekeeping and maintenance. PAJASA focuses on simplifying these operational activities through organised property management solutions.'],
  ['Focus on Guest Satisfaction', 'A comfortable stay and responsive guest support are important for building a positive rental experience. PAJASA’s hospitality-focused approach helps coordinate essential guest services and property upkeep.'],
  ['Understanding of the Indian Accommodation Market', 'With experience in the serviced apartment and accommodation sector across multiple Indian cities, PAJASA understands the operational requirements of managing accommodation for business travellers and other guests.'],
  ['Simplified Property Management', 'Property owners can reduce their involvement in routine management activities through professional operational coordination, allowing them to focus on other priorities while their properties receive dedicated management attention.'],
  ['Property Management Beyond Short-Term Rentals', 'PAJASA’s broader property management expertise extends to serviced apartments, guest house management, and accommodation solutions. This wider industry experience provides valuable insight into property operations and hospitality requirements.'],
];

const CITIES = [
  { icon: Building, name: 'Mumbai', text: 'Transforming residential apartments across BKC, Bandra, Andheri, and South Mumbai into high-yield short-term rentals. We handle photography, dynamic corporate & leisure pricing, check-ins, housekeeping, and maintenance.', tags: ['Corporate Travel', 'Dynamic Pricing', 'Full Operations'] },
  { icon: Palmtree, name: 'Goa', text: 'Tailored villa and apartment management for Goa’s vibrant leisure market. Our local team balances peak-season rate optimization with steady off-season occupancy, 24/7 guest support, and reliable upkeep.', tags: ['Holiday Villas', 'Peak-Season Yield', '24/7 Support'] },
  { icon: Building, name: 'Pune', text: 'Serving IT and corporate hubs like Hinjewadi, Baner, Koregaon Park, and Viman Nagar. We focus on spotless serviced-apartment standards, extended-stay conversions, and consistent year-round bookings.', tags: ['Extended Stays', 'IT Hub Demand', 'Guest Care'] },
  { icon: Laptop, name: 'Bangalore', text: 'Ideal for apartments and villas near Whitefield, Indiranagar, Koramangala, and HSR Layout. We combine tech-enabled pricing with hands-on housekeeping to deliver strong reviews and repeat bookings.', tags: ['Startup & Corporate', 'Serviced Homes', 'High Ratings'] },
  { icon: Landmark, name: 'Jaipur', text: 'Curated short-term rental management for Jaipur’s thriving tourism and corporate travel segments. We handle setup, listing marketing, warm guest check-ins, housekeeping, and 24/7 maintenance support.', tags: ['Leisure & Heritage', 'Setup & Staging', 'Local Support'] },
  { icon: Landmark, name: 'Dubai', text: 'End-to-end holiday home management across Dubai Marina, Downtown, and Jumeirah. From standout listing staging and dynamic pricing to guest screening and hotel-grade turnovers, enjoy truly passive income.', tags: ['Dubai Marina', 'Downtown & Jumeirah', 'Hotel-Grade Care'] },
];

const STORIES = [
  { city: 'Mumbai', badge: '6 Months', title: 'Mumbai Apartment', text: 'Professional photography, amenity staging, and dynamic corporate-travel pricing helped this luxury apartment achieve a 20% occupancy lift and 25% rental income growth.', stats: [['+20%', 'Occupancy'], ['+25%', 'Rental Income']] },
  { city: 'Bangalore', badge: 'Top Rated', title: 'Bangalore Villa', text: 'After onboarding, this villa saw a notable surge in 5-star guest reviews and repeat family bookings, driven by spotless housekeeping and proactive check-in care.', stats: [['4.9★', 'Avg Rating']] },
  { city: 'Pune', badge: 'Year-Round', title: 'Pune Serviced Apartment', text: 'Consistent marketing to relocating executives and extended-stay guests kept this serviced apartment at strong occupancy even during traditional off-peak months.', stats: [['Steady', 'Off-Peak Demand']] },
];

// [feature, basic, core, pro]
const PLAN_ROWS: [string, boolean, boolean, boolean][] = [
  ['Airbnb Listing Creation & Optimization', true, true, true],
  ['Dynamic Price & Occupancy Management', true, true, true],
  ['Guest Communication & Inquiry Handling', true, true, true],
  ['Booking Confirmation & Calendar Management', true, true, true],
  ['Review & Reputation Management', true, true, true],
  ['Longer-Stay Guest Conversion', true, true, true],
  ['Professional Housekeeping & Cleaning', false, true, true],
  ['Fresh Linens, Towels & Guest Amenities', false, true, true],
  ['Post-Stay Damage Inspection & Reporting', false, true, true],
  ['In-Person Check-In & Personalized Welcome', false, false, true],
  ['Exclusive Welcome Kits & Guest Gifts', false, false, true],
  ['Deep Cleaning & Laundry Pickup/Drop', false, false, true],
];

const FAQS = [
  { q: 'What does an Airbnb management company do?', a: 'An Airbnb management company handles listing creation and optimization, dynamic pricing, guest inquiries, check-ins, housekeeping, maintenance, and day-to-day rental operations on behalf of property owners.' },
  { q: 'How does PAJASA Airbnb property management work?', a: 'We start with a property assessment, then move through setup, photography, listing launch, dynamic pricing, guest management, housekeeping turnovers, and transparent monthly owner reporting.' },
  { q: 'How much does Airbnb management cost?', a: 'Management fees depend on the property’s city, size, furnishing level, and selected plan (Basic, Core, or Pro). We share a transparent quote after reviewing your property details.' },
  { q: 'Which types of properties can PAJASA manage?', a: 'We manage well-furnished apartments, villas, studios, serviced apartments, and holiday homes located in prime business and leisure neighborhoods.' },
  { q: 'Can I still use my property for personal stays?', a: 'Yes. You can block out dates for personal or family stays directly in coordination with our team, provided there are no confirmed guest bookings on those dates.' },
  { q: 'How do I receive payouts and performance updates?', a: 'Owners receive clear monthly summaries detailing bookings, occupancy, nightly rates, and operational notes alongside payout reconciliations according to the agreed management model.' },
];

const h2 = 'text-3xl sm:text-4xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight';
const body = 'text-sm sm:text-base text-[#555555] leading-relaxed';
const eyebrow = 'text-[11px] font-bold uppercase tracking-widest text-[#D67800]';
const btn = 'inline-flex items-center justify-center gap-2 rounded-full bg-[#F59A16] hover:bg-[#E08905] text-[#1E3A4C] text-sm font-bold shadow-sm transition-colors';
const card = 'rounded-2xl border border-[#EFEAE0] bg-white shadow-[0_8px_28px_rgba(15,23,42,0.05)]';

function Mark({ on }: { on: boolean }) {
  return on ? (
    <span className="inline-flex w-6 h-6 rounded-full bg-[#FFF1DC] text-[#D67800] items-center justify-center"><Check className="w-3.5 h-3.5" aria-label="Included" /></span>
  ) : (
    <span className="inline-flex w-6 h-6 rounded-full bg-slate-100 text-slate-400 items-center justify-center"><X className="w-3.5 h-3.5" aria-label="Not included" /></span>
  );
}

export default function AirbnbManagementPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div className="bg-white text-[#555555]">
      <JsonLd data={[breadcrumbLd([['Home', '/'], ['Services', '/services/'], ['Airbnb Management', PATH]]), faqLd]} />

      {/* 1. Hero */}
      <section className="relative w-full overflow-hidden bg-[#1E2229] text-white">
        <img src={HERO} alt="Professionally managed furnished short-term rental apartment" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center opacity-35" />
        <div className="absolute inset-0 bg-linear-to-r from-[#181B20]/95 via-[#181B20]/80 to-[#181B20]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20 sm:pt-44 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-300 font-semibold mb-6">
              <Link href="/" className="hover:text-[#F59A16]">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/services/" className="hover:text-[#F59A16]">Services</Link>
              <span className="mx-2">/</span>
              <span className="text-white" aria-current="page">Airbnb Management</span>
            </nav>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#F59A16] mb-4">PAJASA Airbnb Management</p>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12]">
              Airbnb Management <span className="text-[#F59A16]">Company</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Turn your property into a professionally managed short-term rental in prime business and leisure hubs — combining dynamic pricing, 5-star guest care, and hands-free operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#assessment" className={`${btn} px-7 py-3`}>Request Property Assessment <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
              <a href="#plans" className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/40 text-sm font-semibold transition-colors">Explore Plans</a>
            </div>
          </div>
          <dl className="lg:col-span-4 grid grid-cols-2 gap-4">
            {[['+25%', 'Rental Income'], ['92%', 'Avg. Occupancy']].map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse rounded-xl bg-white/5 border border-white/10 p-5">
                <dt className="mt-1 text-xs text-slate-300">{l}</dt>
                <dd className="text-3xl sm:text-4xl font-extrabold text-[#F59A16]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. What is / what does */}
      <section className="py-16 lg:py-20 border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <div className="space-y-4">
            <h2 className={h2}>What is Airbnb Management?</h2>
            <p className={body}>
              Airbnb management is the professional management of short-term rental properties listed on platforms like Airbnb, helping property owners maximise rental income while providing guests with a seamless stay experience. It involves handling everything from property listing and guest communication to bookings, check-ins, housekeeping, maintenance, and pricing optimisation. Professional Airbnb management services allow property owners to earn income from their properties without having to manage daily operations themselves.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className={h2}>What Does an Airbnb Management Company Do?</h2>
            <p className={body}>
              An Airbnb management company handles the day-to-day operations of short-term rental properties on behalf of property owners, managing listings, bookings, guest communication, pricing, housekeeping, and maintenance to ensure smooth operations and a positive guest experience. Instead of handling every aspect of a rental independently, owners can partner with a professional Airbnb management company to simplify operations, save time, and improve their property’s rental performance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. PAJASA + stress-free box */}
      <section className="py-16 lg:py-20 bg-[#FAFAF8] border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className={h2}>Airbnb Management Company PAJASA</h2>
            <p className={body}>
              PAJASA Stay Solutions Pvt. Ltd. provides professional property management and accommodation solutions designed to simplify property operations and improve the guest experience. As a{' '}
              <Link href="/our-services/residential-property-management/" className="font-semibold text-[#3F3F3F] underline decoration-[#F59A16] underline-offset-4 hover:text-[#D67800]">property management company in India</Link>, PAJASA helps address the operational requirements associated with managing rental properties and hospitality accommodations.
            </p>
            <p className={body}>
              Managing an Airbnb property involves more than simply listing an apartment online. It requires booking coordination, guest communication, property upkeep, housekeeping, and consistent attention to the overall guest experience. Professional management support helps property owners streamline these responsibilities.
            </p>
          </div>
          <div className={`lg:col-span-6 ${card} p-6 sm:p-8`}>
            <h3 className="text-xl font-extrabold text-[#3F3F3F]">Want a Stress-Free Operations Under One Roof?</h3>
            <ul className="mt-5 space-y-3">
              {STRESS_FREE.map(([t, d]) => (
                <li key={t} className="flex gap-3 text-sm text-[#555555] leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#F59A16]" aria-hidden="true" />
                  <span><strong className="text-[#3F3F3F]">{t}:</strong> {d}</span>
                </li>
              ))}
            </ul>
            <a href="#assessment" className={`${btn} mt-6 px-6 py-2.5`}>Get a Complete Airbnb Management Quote</a>
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="py-16 lg:py-20 border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={eyebrow}>Our Services</p>
          <h2 className={`${h2} mt-2`}>PAJASA Airbnb Property Management Services</h2>
          <p className={`${body} mt-3`}>Structured hospitality operations designed to protect your asset and elevate every guest stay.</p>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <li key={title} className={`${card} p-6`}>
                <span className="flex w-11 h-11 items-center justify-center rounded-xl bg-[#FFF7EB] text-[#F59A16]"><Icon className="w-5 h-5" aria-hidden="true" /></span>
                <h3 className="mt-4 text-lg font-bold text-[#3F3F3F]">{title}</h3>
                <p className="mt-2 text-sm text-[#555555] leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Benefits + why choose */}
      <section className="py-16 lg:py-20 bg-[#FAFAF8] border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={h2}>Benefits of Airbnb Management for Property Owners</h2>
          <p className={`${body} mt-3 max-w-3xl`}>
            Partnering with a dedicated Airbnb management company helps property owners transition from ad-hoc hosting to structured hospitality operations with consistent guest care, transparent reporting, and predictable oversight.
          </p>
          <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {BENEFITS.map(([t, d]) => (
              <li key={t} className="flex gap-3 rounded-xl bg-white border border-[#EFEAE0] p-5 text-sm text-[#555555] leading-relaxed">
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#F59A16]" aria-hidden="true" />
                <span><strong className="text-[#3F3F3F]">{t}</strong> — {d}</span>
              </li>
            ))}
          </ul>
          <p className={`${body} mt-6`}>
            With PAJASA, property owners can benefit from a more organised approach to Airbnb property management, combining operational support, hospitality expertise, and rental performance optimisation.
          </p>

          <h3 className="mt-14 text-2xl sm:text-3xl font-extrabold text-[#3F3F3F] tracking-tight">Why Choose PAJASA as Your Airbnb Management Company?</h3>
          <p className={`${body} mt-3 max-w-3xl`}>
            Choosing the right Airbnb management company is essential for maintaining your property’s standards, simplifying rental operations, and creating a positive guest experience. PAJASA Stay Solutions Pvt. Ltd. combines property management expertise with hospitality-focused solutions to help property owners manage their rental properties more efficiently. Here’s why property owners can consider PAJASA for professional Airbnb and short-term rental management:
          </p>
          <ol className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY.map(([t, d], i) => (
              <li key={t} className={`${card} p-6`}>
                <h4 className="text-base font-bold text-[#3F3F3F]">{i + 1}. {t}</h4>
                <p className="mt-2 text-sm text-[#555555] leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Locations */}
      <section className="py-16 lg:py-20 border-b border-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={h2}>PAJASA Airbnb Management Services Across Multiple Locations</h2>
          <p className={`${body} mt-3`}>Every city has unique demand drivers. Here is how PAJASA tailors operations locally.</p>
          <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CITIES.map(({ icon: Icon, name, text, tags }) => (
              <li key={name} className={`${card} p-6 flex flex-col`}>
                <span className="flex w-11 h-11 items-center justify-center rounded-xl bg-[#FFF7EB] text-[#F59A16]"><Icon className="w-5 h-5" aria-hidden="true" /></span>
                <h3 className="mt-4 text-lg font-bold text-[#3F3F3F]">Airbnb Management in {name}</h3>
                <p className="mt-2 flex-1 text-sm text-[#555555] leading-relaxed">{text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tags.map((t) => <li key={t} className="rounded-full bg-[#FAFAF8] border border-[#EFEAE0] px-3 py-1 text-xs font-semibold text-[#3F3F3F]">{t}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Success stories */}
      <section className="py-16 lg:py-20 bg-[#1E2229] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Case Studies &amp; Success Stories</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">See how professional listing optimization and operations uplift performance across property types.</p>
          <ul className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORIES.map((s) => (
              <li key={s.title} className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-300">{s.city}</span>
                  <span className="rounded-full bg-[#F59A16]/15 text-[#F59A16] px-3 py-1">{s.badge}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-300 leading-relaxed">{s.text}</p>
                <dl className="mt-5 flex gap-6">
                  {s.stats.map(([v, l]) => (
                    <div key={l} className="flex flex-col-reverse">
                      <dt className="text-xs text-slate-400">{l}</dt>
                      <dd className="text-2xl font-extrabold text-[#F59A16]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Plans */}
      <section id="plans" className="scroll-mt-24 py-16 lg:py-20 border-b border-[#EFEAE0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={eyebrow}>Management Plans</p>
          <h2 className={`${h2} mt-2`}>Compare Basic, Core &amp; Pro Plans</h2>
          <p className={`${body} mt-3`}>Pick the service level that matches your goals. Selecting a plan fills it in on the assessment form below.</p>
          <div className={`mt-8 overflow-x-auto ${card}`}>
            <table className="w-full min-w-[620px] text-sm">
              <thead>
                <tr className="border-b border-[#EFEAE0] text-left">
                  <th scope="col" className="px-5 py-4 font-bold text-[#3F3F3F]">Key Features</th>
                  <th scope="col" className="px-5 py-4 text-center"><span className="block font-bold text-[#3F3F3F]">Basic Plan</span><span className="text-xs font-normal">Listing &amp; Pricing</span></th>
                  <th scope="col" className="px-5 py-4 text-center bg-[#FFF7EB]"><span className="block text-[10px] font-bold uppercase tracking-wider text-[#D67800]">Most Popular</span><span className="block font-bold text-[#3F3F3F]">Core Plan</span><span className="text-xs font-normal">Operations &amp; Care</span></th>
                  <th scope="col" className="px-5 py-4 text-center"><span className="block font-bold text-[#3F3F3F]">Pro Plan</span><span className="text-xs font-normal">Full Hospitality</span></th>
                </tr>
              </thead>
              <tbody>
                {PLAN_ROWS.map(([f, b, c, p]) => (
                  <tr key={f} className="border-b border-[#F3EFE7]">
                    <th scope="row" className="px-5 py-3 text-left font-medium text-[#3F3F3F]">{f}</th>
                    <td className="px-5 py-3 text-center"><Mark on={b} /></td>
                    <td className="px-5 py-3 text-center bg-[#FFF7EB]/60"><Mark on={c} /></td>
                    <td className="px-5 py-3 text-center"><Mark on={p} /></td>
                  </tr>
                ))}
                <tr>
                  <td className="px-5 py-4 text-xs text-[#666666]">Custom management fees are quoted after property assessment based on city, size, and scope.</td>
                  {['basic', 'core', 'pro'].map((k) => (
                    <td key={k} className={`px-5 py-4 text-center ${k === 'core' ? 'bg-[#FFF7EB]/60' : ''}`}>
                      <a href={`#plan-${k}`} className={`${btn} px-4 py-2 text-xs`}>Select {k[0].toUpperCase() + k.slice(1)}</a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-16 lg:py-20 bg-[#FAFAF8] border-b border-[#EFEAE0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={eyebrow}>FAQ</p>
          <h2 className={`${h2} mt-2`}>Frequently Asked Questions</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0} className="group rounded-xl bg-white border border-[#EFEAE0] shadow-sm open:border-[#F59A16]/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm sm:text-base font-bold text-[#3F3F3F]">
                  <h3>{f.q}</h3>
                  <span className="text-xl text-[#F59A16] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className={`${body} px-5 pb-5`}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Assessment */}
      <section id="assessment" className="scroll-mt-24 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className={eyebrow}>Request Assessment</p>
            <h2 className={h2}>Get Your Airbnb Property Managed by PAJASA</h2>
            <p className={body}>Share a few details about your furnished apartment, villa, or studio. Our local city team will prepare a tailored assessment and revenue outlook.</p>
            <ul className="space-y-2.5">
              {['Suitability & local demand evaluation', 'Recommended plan & pricing strategy', 'Zero-obligation owner consultation'].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-semibold text-[#3F3F3F]">
                  <CheckCircle2 className="w-5 h-5 text-[#F59A16]" aria-hidden="true" />{t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className={`${card} p-6 sm:p-8`}>
              <h3 id="assessment-form-heading" className="text-xl font-extrabold text-[#3F3F3F] mb-6">Property Assessment Form</h3>
              <PropertyAssessmentForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
