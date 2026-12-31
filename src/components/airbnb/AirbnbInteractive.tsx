'use client';

import { useState } from 'react';
import { Building, Building2, ChevronDown, Landmark, Laptop, Palmtree, Castle } from 'lucide-react';

// Interactive parts of the Airbnb management page: the city tabs and the FAQ accordion.
// Layout and spacing follow the approved Google Sites reference; colours use the PAJASA theme.

const CITY_DATA = [
  { key: 'mumbai', name: 'Mumbai', icon: Building2, desc: 'Transforming residential apartments across BKC, Bandra, Andheri, and South Mumbai into high-yield short-term rentals. We handle photography, dynamic corporate & leisure pricing, check-ins, housekeeping, and maintenance.', tags: ['Corporate Travel', 'Dynamic Pricing', 'Full Operations'] },
  { key: 'goa', name: 'Goa', icon: Palmtree, desc: 'Tailored villa and apartment management for Goa’s vibrant leisure market. Our local team balances peak-season rate optimization with steady off-season occupancy, 24/7 guest support, and reliable upkeep.', tags: ['Holiday Villas', 'Peak-Season Yield', '24/7 Support'] },
  { key: 'pune', name: 'Pune', icon: Building, desc: 'Serving IT and corporate hubs like Hinjewadi, Baner, Koregaon Park, and Viman Nagar. We focus on spotless serviced-apartment standards, extended-stay conversions, and consistent year-round bookings.', tags: ['Extended Stays', 'IT Hub Demand', 'Guest Care'] },
  { key: 'bangalore', name: 'Bangalore', icon: Laptop, desc: 'Ideal for apartments and villas near Whitefield, Indiranagar, Koramangala, and HSR Layout. We combine tech-enabled pricing with hands-on housekeeping to deliver strong reviews and repeat bookings.', tags: ['Startup & Corporate', 'Serviced Homes', 'High Ratings'] },
  { key: 'jaipur', name: 'Jaipur', icon: Castle, desc: 'Curated short-term rental management for Jaipur’s thriving tourism and corporate travel segments. We handle setup, listing marketing, warm guest check-ins, housekeeping, and 24/7 maintenance support.', tags: ['Leisure & Heritage', 'Setup & Staging', 'Local Support'] },
  { key: 'dubai', name: 'Dubai', icon: Landmark, desc: 'End-to-end holiday home management across Dubai Marina, Downtown, and Jumeirah. From standout listing staging and dynamic pricing to guest screening and hotel-grade turnovers, enjoy truly passive income.', tags: ['Dubai Marina', 'Downtown & Jumeirah', 'Hotel-Grade Care'] },
];

export function CityTabs() {
  const [active, setActive] = useState(CITY_DATA[0].key);
  const city = CITY_DATA.find((c) => c.key === active) ?? CITY_DATA[0];
  const Icon = city.icon;

  return (
    <>
      <div role="tablist" aria-label="Cities" className="flex flex-wrap justify-center gap-2.5 mb-8">
        {CITY_DATA.map((c) => {
          const on = c.key === active;
          return (
            <button
              key={c.key}
              type="button"
              role="tab"
              id={`city-tab-${c.key}`}
              aria-selected={on}
              aria-controls="city-panel"
              onClick={() => setActive(c.key)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                on
                  ? 'bg-[#22262c] text-white border-[#22262c] shadow-[0_6px_16px_-6px_rgba(34,38,44,0.25)]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      <div id="city-panel" role="tabpanel" aria-labelledby={`city-tab-${city.key}`} className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-[0_14px_40px_-12px_rgba(15,23,42,0.08)]">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
          <div className="w-16 h-16 rounded-2xl bg-[#FFF7EB] text-[#F59A16] flex items-center justify-center shrink-0">
            <Icon className="w-8 h-8" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#22262c] mb-3">Airbnb Management in {city.name}</h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{city.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {city.tags.map((t) => (
                <span key={t} className="px-3.5 py-1.5 rounded-full bg-[#faf9f6] border border-slate-200 text-[#22262c] text-xs font-semibold">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const on = open.has(i);
        return (
          <div key={item.q} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden transition-all">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`faq-answer-${i}`}
                onClick={() => toggle(i)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-['Plus_Jakarta_Sans'] font-bold text-sm sm:text-base text-[#22262c] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-[#F59A16] shrink-0 transition-transform duration-300 ${on ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-answer-${i}`} className={`grid transition-all duration-300 ease-in-out ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">{item.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
