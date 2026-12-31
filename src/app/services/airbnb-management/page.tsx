import type { Metadata } from 'next';
import {
  ArrowRight, CalendarCheck, Camera, Check, ChevronDown, CircleCheck, LineChart, MailOpen, MapPin, MessagesSquare, PieChart, Sparkles, Star, Tags, TrendingUp, Wrench, X,
} from 'lucide-react';
import { withPageSeo } from '@/lib/pageSeo';
import { withSocial } from '@/lib/social';
import { JsonLd, breadcrumbLd } from '@/lib/seo';
import { PropertyAssessmentForm } from '@/components/airbnb/PropertyAssessmentForm';
import { CityTabs, FaqAccordion } from '@/components/airbnb/AirbnbInteractive';

// Airbnb management page: layout, spacing and wording follow the approved Google Sites reference;
// colours are the PAJASA theme (orange #F59A16, dark #22262c, cream #faf9f6).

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

const H = "font-['Plus_Jakarta_Sans']";
const NAVY = 'text-[#22262c]';
const shadowSoft = 'shadow-[0_14px_40px_-12px_rgba(15,23,42,0.08)]';

const SERVICES = [
  { icon: Camera, title: 'Listing Creation & Staging', text: 'Editorial photography, high-converting copy, and amenity presentation across booking channels.' },
  { icon: Tags, title: 'Dynamic Pricing & Yield', text: 'Market-aware rate adjustments for corporate demand, weekends, seasonality, and extended stays.' },
  { icon: MessagesSquare, title: 'Guest Screening & Support', text: 'Responsive messaging, booking coordination, check-in guidance, and 24/7 traveler assistance.' },
  { icon: Sparkles, title: 'Hotel-Grade Housekeeping', text: 'Standardized turnovers, fresh linens, curated amenities, and post-stay inspection checklists.' },
  { icon: Wrench, title: 'Preventive Maintenance', text: 'Timely repairs, appliance servicing, and local vendor coordination to safeguard property value.' },
  { icon: PieChart, title: 'Transparent Owner Reporting', text: 'Clear monthly visibility into occupancy, payouts, reviews, and operational performance.' },
];

const STRESS_FREE = [
  ['Single Point of Accountability', 'Listing, cleaning, maintenance, and reporting unified in one team.'],
  ['Hospitality-First Standards', 'Trained staff applying serviced-apartment discipline to every turnover.'],
  ['Transparent Owner Reporting', 'Clear monthly visibility into bookings, occupancy, and payouts.'],
  ['Flexible Management Tiers', 'Choose Basic, Core, or Pro based on how hands-off you want to be.'],
];

const BENEFITS = [
  ['Improved Rental Income Potential', 'Dynamic pricing, seasonal adjustments, and listing optimisation help maximise revenue without leaving dates underpriced.'],
  ['Save Time and Effort', 'End-to-end coordination covers inquiries, turnovers, maintenance, and owner reporting so you stay hands-off.'],
  ['Better Guest Experience', 'Prompt communication, hotel-grade cleanliness, and smooth check-ins drive stronger reviews and repeat bookings.'],
  ['Professional Expertise and Market Insights', 'Local demand tracking, competitor benchmarking, and channel positioning keep your property competitive year-round.'],
  ['Hassle-Free Property Management', 'Vetted vendors, preventive upkeep, and clear escalation protocols protect your asset with minimal day-to-day friction.'],
];

// Icon paths copied from the reference (24×24 outline icons).
const WHY: { title: string; text: string; paths: string[] }[] = [
  { title: '1. Professional Property Management Expertise', text: 'PAJASA brings experience in property management and accommodation solutions, helping streamline essential rental operations while maintaining property standards and guest satisfaction.', paths: ['M3 21h18M5 21V7l7-4 7 4v14M9 10h2m2 0h2M9 14h2m2 0h2'] },
  { title: '2. End-to-End Operational Support', text: 'Managing a rental property involves several responsibilities, from booking coordination and guest communication to housekeeping and maintenance. PAJASA focuses on simplifying these operational activities through organised property management solutions.', paths: ['M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'] },
  { title: '3. Focus on Guest Satisfaction', text: 'A comfortable stay and responsive guest support are important for building a positive rental experience. PAJASA’s hospitality-focused approach helps coordinate essential guest services and property upkeep.', paths: ['M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z'] },
  { title: '4. Understanding of the Indian Accommodation Market', text: 'With experience in the serviced apartment and accommodation sector across multiple Indian cities, PAJASA understands the operational requirements of managing accommodation for business travellers and other guests.', paths: ['M15 10.5a3 3 0 11-6 0 3 3 0 016 0z', 'M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z'] },
  { title: '5. Simplified Property Management', text: 'Property owners can reduce their involvement in routine management activities through professional operational coordination, allowing them to focus on other priorities while their properties receive dedicated management attention.', paths: ['M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z'] },
  { title: '6. Property Management Beyond Short-Term Rentals', text: 'PAJASA’s broader property management expertise extends to serviced apartments, guest house management, and accommodation solutions. This wider industry experience provides valuable insight into property operations and hospitality requirements.', paths: ['M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z'] },
];

function Mark({ on }: { on: boolean }) {
  return on ? (
    <span className="inline-flex w-6 h-6 rounded-full bg-[#FFF1DC] text-[#E08905] items-center justify-center"><Check className="w-3 h-3" strokeWidth={3} aria-label="Included" /></span>
  ) : (
    <span className="inline-flex w-6 h-6 rounded-full bg-slate-100 text-slate-400 items-center justify-center"><X className="w-3 h-3" strokeWidth={3} aria-label="Not included" /></span>
  );
}

function HeroArt() {
  return (
    <svg viewBox="0 0 560 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm" aria-hidden="true">
      <defs>
        <linearGradient id="ab-bgPanel" x1="0" y1="0" x2="560" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#FFF7EB" />
        </linearGradient>
        <linearGradient id="ab-orangeSoft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFEBCC" />
          <stop offset="100%" stopColor="#FDD9A3" />
        </linearGradient>
        <linearGradient id="ab-amberSoft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF1DC" />
          <stop offset="100%" stopColor="#FCDDB0" />
        </linearGradient>
        <linearGradient id="ab-slateSoft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eef0f3" />
          <stop offset="100%" stopColor="#dde1e7" />
        </linearGradient>
      </defs>
      <rect x="20" y="20" width="520" height="360" rx="28" fill="url(#ab-bgPanel)" stroke="#e2e8f0" strokeWidth="1.5" />
      <g fill="#cbd5e1" opacity="0.45">
        <circle cx="70" cy="70" r="2.5" /><circle cx="105" cy="70" r="2.5" /><circle cx="140" cy="70" r="2.5" />
        <circle cx="70" cy="105" r="2.5" /><circle cx="105" cy="105" r="2.5" /><circle cx="140" cy="105" r="2.5" />
        <circle cx="430" cy="310" r="2.5" /><circle cx="465" cy="310" r="2.5" /><circle cx="500" cy="310" r="2.5" />
      </g>
      <rect x="95" y="160" width="90" height="190" rx="14" fill="url(#ab-slateSoft)" />
      <rect x="198" y="110" width="118" height="240" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="330" y="145" width="108" height="205" rx="14" fill="url(#ab-amberSoft)" />
      <g transform="translate(362, 68)">
        <rect x="0" y="0" width="66" height="66" rx="14" fill="#fde68a" opacity="0.9" />
        <circle cx="33" cy="0" r="10" fill="#fde68a" opacity="0.9" />
        <circle cx="66" cy="33" r="10" fill="#fde68a" opacity="0.9" />
        <path d="M33 20L19 31V46H47V31L33 20Z" fill="#ffffff" />
        <rect x="29" y="36" width="8" height="10" rx="1.5" fill="#f59e0b" opacity="0.5" />
      </g>
      <g fill="#94a3b8" opacity="0.25">
        <rect x="115" y="185" width="20" height="24" rx="4" /><rect x="148" y="185" width="20" height="24" rx="4" />
        <rect x="115" y="225" width="20" height="24" rx="4" /><rect x="148" y="225" width="20" height="24" rx="4" />
        <rect x="350" y="170" width="24" height="26" rx="4" /><rect x="388" y="170" width="24" height="26" rx="4" />
        <rect x="350" y="212" width="24" height="26" rx="4" /><rect x="388" y="212" width="24" height="26" rx="4" />
      </g>
      <g transform="translate(221, 150)">
        <rect width="72" height="72" rx="18" fill="url(#ab-orangeSoft)" />
        <path d="M36 18L16 34V54C16 55.6569 17.3431 57 19 57H53C54.6569 57 56 55.6569 56 54V34L36 18Z" fill="#F59A16" />
        <rect x="30" y="40" width="12" height="17" rx="2.5" fill="#FFF7EB" />
      </g>
      <path d="M75 305C145 295 190 250 255 262C320 274 370 195 470 170" stroke="#22262c" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="470" cy="170" r="6" fill="#22262c" />
      <circle cx="470" cy="170" r="12" fill="#22262c" opacity="0.2" />
    </svg>
  );
}

export default function AirbnbManagementPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div className="bg-[#faf9f6] text-[#22262c] font-['Inter',sans-serif] antialiased">
      <JsonLd data={[breadcrumbLd([['Home', '/'], ['Services', '/services/'], ['Airbnb Management', PATH]]), faqLd]} />

      {/* 1. Hero (top padding includes the fixed site header) */}
      <section className="relative w-full overflow-hidden bg-linear-to-br from-[#faf9f6] via-white to-[#FFF7EB]/60 border-b border-slate-200/70">
        <div className="absolute -top-24 right-0 w-[520px] h-[520px] bg-[#FDEBD0]/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-[#FFF1DC]/50 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-14 sm:pt-40 sm:pb-16 lg:pt-44 lg:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#22262c]/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59A16]" />
                <span>PAJASA AIRBNB MANAGEMENT</span>
              </div>
              <h1 className={`${H} text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold ${NAVY} leading-[1.08] tracking-[-0.03em]`}>
                Airbnb Management Company
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Turn your property into a professionally managed short-term rental in prime business and leisure hubs &mdash; combining dynamic pricing, 5-star guest care, and hands-free operations.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a href="#assessment" className={`group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white ${NAVY} text-sm sm:text-base font-semibold shadow-[0_10px_28px_-6px_rgba(15,23,42,0.12)] border border-slate-200/80 hover:border-[#FAD9A8] hover:-translate-y-0.5 transition-all`}>
                  <span>Request Property Assessment</span>
                  <ArrowRight className="w-4 h-4 text-[#F59A16] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </a>
                <a href="#plans" className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-[#22262c] transition-colors">
                  <span>Explore Plans</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-lg aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center">
                <HeroArt />
                <div className={`motion-safe:animate-[ab-float_5s_ease-in-out_infinite] absolute top-4 left-0 sm:top-6 sm:-left-4 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl ${shadowSoft} border border-slate-200/80 flex items-center gap-3`}>
                  <div className="w-10 h-10 rounded-xl bg-[#FFF7EB] text-[#F59A16] flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className={`${H} font-extrabold text-lg ${NAVY} leading-none`}>+25%</div>
                    <div className="text-[11px] font-medium text-slate-500 mt-0.5">Rental Income</div>
                  </div>
                </div>
                <div className={`motion-safe:animate-[ab-float_6s_ease-in-out_1.2s_infinite] absolute bottom-4 right-0 sm:bottom-6 sm:-right-3 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl ${shadowSoft} border border-slate-200/80 flex items-center gap-3`}>
                  <div className="w-10 h-10 rounded-xl bg-[#22262c]/5 text-[#22262c] flex items-center justify-center">
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className={`${H} font-extrabold text-lg ${NAVY} leading-none`}>92%</div>
                    <div className="text-[11px] font-medium text-slate-500 mt-0.5">Avg. Occupancy</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What is / What does */}
      <section id="what-is-airbnb-management" className="py-14 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full space-y-5">
            <h2 className={`${H} text-3xl sm:text-4xl font-extrabold ${NAVY} tracking-tight leading-tight`}>What is Airbnb Management?</h2>
            <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed w-full">
              Airbnb management is the professional management of short-term rental properties listed on platforms like Airbnb, helping property owners maximise rental income while providing guests with a seamless stay experience. It involves handling everything from property listing and guest communication to bookings, check-ins, housekeeping, maintenance, and pricing optimisation. Professional Airbnb management services allow property owners to earn income from their properties without having to manage daily operations themselves.
            </p>
            <h2 id="what-does-an-airbnb-management-company-do" className={`${H} text-3xl sm:text-4xl font-extrabold ${NAVY} tracking-tight leading-tight pt-4`}>
              What Does an Airbnb Management Company Do?
            </h2>
            <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed w-full">
              An Airbnb management company handles the day-to-day operations of short-term rental properties on behalf of property owners, managing listings, bookings, guest communication, pricing, housekeeping, and maintenance to ensure smooth operations and a positive guest experience. Instead of handling every aspect of a rental independently, owners can partner with a professional Airbnb management company to simplify operations, save time, and improve their property&apos;s rental performance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Airbnb Management Company PAJASA */}
      <section id="benefits" className="py-16 sm:py-20 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className={`${H} text-3xl sm:text-4xl font-extrabold ${NAVY} mb-8`}>Airbnb Management Company PAJASA</h2>
              <div className="space-y-5 text-slate-600 text-base sm:text-lg leading-relaxed">
                <p>PAJASA Stay Solutions Pvt. Ltd. provides professional property management and accommodation solutions designed to simplify property operations and improve the guest experience. As a property management company in India, PAJASA helps address the operational requirements associated with managing rental properties and hospitality accommodations.</p>
                <p>Managing an Airbnb property involves more than simply listing an apartment online. It requires booking coordination, guest communication, property upkeep, housekeeping, and consistent attention to the overall guest experience. Professional management support helps property owners streamline these responsibilities.</p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className={`bg-[#22262c] text-white rounded-3xl p-8 sm:p-9 ${shadowSoft} relative overflow-hidden`}>
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#F59A16]/20 blur-2xl pointer-events-none" />
                <h3 className={`${H} text-2xl font-bold mb-6`}>Want a Stress-Free Operations Under One Roof?</h3>
                <ul className="space-y-4 text-sm text-slate-300">
                  {STRESS_FREE.map(([t, d]) => (
                    <li key={t} className="flex items-start gap-3">
                      <CircleCheck className="w-4 h-4 fill-[#F59A16] text-[#22262c] mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      <span><strong className="text-white">{t}:</strong> {d}</span>
                    </li>
                  ))}
                </ul>
                <a href="#assessment" className="mt-8 inline-flex items-center justify-center w-full py-3.5 px-6 rounded-xl bg-[#F59A16] hover:bg-[#E08905] text-white font-semibold text-sm transition-colors">
                  Get a Complete Airbnb Management Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services (2×3 grid) */}
      <section id="comprehensive-services" className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-none mb-12">
            <span className="text-[#F59A16] font-semibold text-xs uppercase tracking-[0.14em]">Our Services</span>
            <h2 className={`${H} text-2xl sm:text-3xl lg:text-4xl font-extrabold ${NAVY} mt-2 lg:whitespace-nowrap`}>PAJASA Airbnb Property Management Services</h2>
            <p className="mt-3 text-slate-600 text-base max-w-3xl">Structured hospitality operations designed to protect your asset and elevate every guest stay.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl bg-[#faf9f6] border border-slate-200/80 p-7">
                <div className="w-11 h-11 rounded-2xl bg-[#FFF7EB] text-[#F59A16] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                </div>
                <h3 className={`${H} font-bold text-lg ${NAVY} mb-2`}>{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Benefits + Why choose */}
      <section id="benefits-property-owners" className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full">
            <h2 className={`${H} text-2xl sm:text-3xl lg:text-4xl font-extrabold ${NAVY} lg:whitespace-nowrap`}>Benefits of Airbnb Management for Property Owners</h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed w-full">
              Partnering with a dedicated Airbnb management company helps property owners transition from ad-hoc hosting to structured hospitality operations with consistent guest care, transparent reporting, and predictable oversight.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm sm:text-base text-slate-600 leading-relaxed list-disc pl-6 marker:text-[#F59A16]">
              {BENEFITS.map(([t, d]) => (
                <li key={t}><strong className={`${H} font-bold ${NAVY}`}>{t}</strong> &mdash; {d}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed w-full">
              With PAJASA, property owners can benefit from a more organised approach to Airbnb property management, combining operational support, hospitality expertise, and rental performance optimisation.
            </p>
          </div>

          <div className="pt-10 mt-10 border-t border-slate-200/80">
            <div className="w-full mb-8">
              <h3 className={`${H} text-xl sm:text-2xl lg:text-3xl font-bold ${NAVY} lg:whitespace-nowrap`}>Why Choose PAJASA as Your Airbnb Management Company?</h3>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed w-full">
                Choosing the right Airbnb management company is essential for maintaining your property&apos;s standards, simplifying rental operations, and creating a positive guest experience. PAJASA Stay Solutions Pvt. Ltd. combines property management expertise with hospitality-focused solutions to help property owners manage their rental properties more efficiently. Here&apos;s why property owners can consider PAJASA for professional Airbnb and short-term rental management:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WHY.map(({ title, text, paths }) => (
                <div key={title} className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-[#FAD9A8] transition-all flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF7EB] text-[#F59A16] flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                      {paths.map((d) => <path key={d} strokeLinecap="round" strokeLinejoin="round" d={d} />)}
                    </svg>
                  </div>
                  <div>
                    <h4 className={`${H} font-bold text-lg ${NAVY}`}>{title}</h4>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Locations (tabs) */}
      <section id="locations" className="py-16 sm:py-20 bg-[#faf9f6] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-none text-center mb-10">
            <h2 className={`${H} text-2xl sm:text-3xl lg:text-4xl font-extrabold ${NAVY} lg:whitespace-nowrap`}>PAJASA Airbnb Management Services Across Multiple Locations</h2>
            <p className="mt-3 text-slate-600 text-base max-w-3xl mx-auto">Every city has unique demand drivers. Select a hub to explore how PAJASA tailors operations locally.</p>
          </div>
          <CityTabs />
        </div>
      </section>

      {/* 7. Case studies */}
      <section id="case-studies" className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-left mb-14">
            <h2 className={`${H} text-3xl sm:text-4xl font-extrabold ${NAVY}`}>Case Studies &amp; Success Stories</h2>
            <p className="mt-3 text-slate-600 text-base">See how professional listing optimization and operations uplift performance across property types.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <article className={`rounded-3xl border border-slate-200/80 bg-[#faf9f6] p-7 flex flex-col justify-between hover:shadow-[0_14px_40px_-12px_rgba(15,23,42,0.08)] transition-all`}>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold ${NAVY}`}>
                    <MapPin className="w-3 h-3 fill-[#F59A16] text-white" strokeWidth={2} aria-hidden="true" /> Mumbai
                  </span>
                  <span className="text-xs font-semibold text-[#22262c] bg-[#22262c]/5 px-2.5 py-1 rounded-full">6 Months</span>
                </div>
                <h3 className={`${H} font-bold text-xl ${NAVY} mb-3`}>Mumbai Apartment</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Professional photography, amenity staging, and dynamic corporate-travel pricing helped this luxury apartment achieve a 20% occupancy lift and 25% rental income growth.</p>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6 pt-5 border-t border-slate-200/80">
                <div>
                  <div className={`${H} font-extrabold text-2xl text-[#F59A16]`}>+20%</div>
                  <div className="text-xs text-slate-500 font-medium">Occupancy</div>
                </div>
                <div>
                  <div className={`${H} font-extrabold text-2xl ${NAVY}`}>+25%</div>
                  <div className="text-xs text-slate-500 font-medium">Rental Income</div>
                </div>
              </div>
            </article>

            <article className={`rounded-3xl border border-slate-200/80 bg-[#faf9f6] p-7 flex flex-col justify-between hover:shadow-[0_14px_40px_-12px_rgba(15,23,42,0.08)] transition-all`}>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold ${NAVY}`}>
                    <MapPin className="w-3 h-3 fill-[#F59A16] text-white" strokeWidth={2} aria-hidden="true" /> Bangalore
                  </span>
                  <span className="text-xs font-semibold text-[#E08905] bg-[#FFF7EB] px-2.5 py-1 rounded-full">Top Rated</span>
                </div>
                <h3 className={`${H} font-bold text-xl ${NAVY} mb-3`}>Bangalore Villa</h3>
                <p className="text-sm text-slate-600 leading-relaxed">After onboarding, this villa saw a notable surge in 5-star guest reviews and repeat family bookings, driven by spotless housekeeping and proactive check-in care.</p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between">
                <div className="flex text-amber-400 gap-0.5" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />)}
                </div>
                <span className={`text-xs font-semibold ${NAVY}`}>4.9★ Avg Rating</span>
              </div>
            </article>

            <article className={`rounded-3xl border border-slate-200/80 bg-[#faf9f6] p-7 flex flex-col justify-between hover:shadow-[0_14px_40px_-12px_rgba(15,23,42,0.08)] transition-all`}>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold ${NAVY}`}>
                    <MapPin className="w-3 h-3 fill-[#F59A16] text-white" strokeWidth={2} aria-hidden="true" /> Pune
                  </span>
                  <span className="text-xs font-semibold text-[#22262c] bg-[#22262c]/5 px-2.5 py-1 rounded-full">Year-Round</span>
                </div>
                <h3 className={`${H} font-bold text-xl ${NAVY} mb-3`}>Pune Serviced Apartment</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Consistent marketing to relocating executives and extended-stay guests kept this serviced apartment at strong occupancy even during traditional off-peak months.</p>
              </div>
              <div className={`mt-6 pt-5 border-t border-slate-200/80 flex items-center gap-2 text-sm font-semibold ${NAVY}`}>
                <LineChart className="w-4 h-4 text-[#F59A16]" aria-hidden="true" />
                <span>Steady Off-Peak Demand</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8. Plans table */}
      <section id="plans" className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-none mx-auto text-center mb-12">
            <span className="text-[#E08905] font-semibold text-xs uppercase tracking-[0.14em]">Management Plans</span>
            <h2 className={`${H} text-3xl sm:text-4xl font-extrabold ${NAVY} mt-2`}>Compare Basic, Core &amp; Pro Plans</h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base lg:whitespace-nowrap max-w-none">
              Pick the service level that matches your goals. Selecting a plan automatically fills your assessment form below.
            </p>
          </div>
          <div className={`overflow-x-auto rounded-3xl border border-slate-200 ${shadowSoft} bg-white`}>
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="border-b border-slate-200 bg-[#faf9f6]">
                  <th scope="col" className={`p-6 ${H} font-bold text-base ${NAVY} w-2/5`}>Key Features</th>
                  <th scope="col" className="p-6 text-center w-1/5">
                    <div className={`${H} font-bold text-lg ${NAVY}`}>Basic Plan</div>
                    <div className="text-xs text-slate-500 mt-0.5 font-normal">Listing &amp; Pricing</div>
                  </th>
                  <th scope="col" className="p-6 text-center w-1/5 bg-[#FFF7EB]/60 border-x border-[#FDEBD0] relative">
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#F59A16] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-b-lg whitespace-nowrap">Most Popular</span>
                    <div className={`${H} font-bold text-lg text-[#E08905] mt-2`}>Core Plan</div>
                    <div className="text-xs text-[#F59A16]/80 mt-0.5 font-normal">Operations &amp; Care</div>
                  </th>
                  <th scope="col" className="p-6 text-center w-1/5">
                    <div className={`${H} font-bold text-lg ${NAVY}`}>Pro Plan</div>
                    <div className="text-xs text-[#E08905] font-semibold mt-0.5">Full Hospitality</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {PLAN_ROWS.map(([feature, basic, core, pro]) => (
                  <tr key={feature} className="hover:bg-[#faf9f6]/60 transition-colors">
                    <th scope="row" className={`px-6 py-3.5 font-medium ${NAVY}`}>{feature}</th>
                    <td className="px-6 py-3.5 text-center"><Mark on={basic} /></td>
                    <td className="px-6 py-3.5 text-center bg-[#FFF7EB]/40 border-x border-[#FDEBD0]"><Mark on={core} /></td>
                    <td className="px-6 py-3.5 text-center"><Mark on={pro} /></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#faf9f6] border-t border-slate-200">
                  <td className="p-6 text-xs text-slate-500">Custom management fees are quoted after property assessment based on city, size, and scope.</td>
                  <td className="p-5 text-center">
                    <a href="#plan-basic" className="block w-full py-2.5 px-4 rounded-xl border border-[#22262c] text-[#22262c] font-semibold text-sm hover:bg-[#22262c] hover:text-white transition-all">Select Basic</a>
                  </td>
                  <td className="p-5 text-center bg-[#FFF7EB]/60 border-x border-[#FDEBD0]">
                    <a href="#plan-core" className="block w-full py-2.5 px-4 rounded-xl bg-[#F59A16] text-white font-semibold text-sm hover:bg-[#E08905] shadow-sm transition-all">Select Core</a>
                  </td>
                  <td className="p-5 text-center">
                    <a href="#plan-pro" className="block w-full py-2.5 px-4 rounded-xl bg-[#22262c] text-white font-semibold text-sm hover:bg-[#33383f] transition-all">Select Pro</a>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="py-16 sm:py-20 bg-[#faf9f6]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#F59A16] font-semibold text-xs uppercase tracking-[0.14em]">FAQ</span>
            <h2 className={`${H} text-3xl sm:text-4xl font-extrabold ${NAVY} mt-2`}>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* 10. Assessment form */}
      <section id="assessment" className="scroll-mt-28 py-16 sm:py-20 bg-[#22262c] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F59A16]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59A16]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 text-[#FBB750] text-xs font-bold uppercase tracking-[0.14em]">
                <MailOpen className="w-3.5 h-3.5" aria-hidden="true" /> Request Assessment
              </span>
              <h2 className={`${H} text-3xl sm:text-4xl font-extrabold leading-tight`}>Get Your Airbnb Property Managed by PAJASA</h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Share a few details about your furnished apartment, villa, or studio. Our local city team will prepare a tailored assessment and revenue outlook.
              </p>
              <ul className="space-y-3 pt-2 text-sm text-slate-300">
                {['Suitability & local demand evaluation', 'Recommended plan & pricing strategy', 'Zero-obligation owner consultation'].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-[#F59A16]" strokeWidth={3} aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <PropertyAssessmentForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
