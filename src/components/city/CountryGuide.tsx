import Link from 'next/link';
import type { BackendProperty } from '@/lib/api';
import type { CountryLocation } from '@/config/locationsData';
import { transformBackendProperty } from '@/lib/api';
import { apartmentTypeBucket } from '@/lib/utils';
import { CityEnquiry } from '@/components/property/CityContent';

// Written guide for a country page (/ae/, /in/). It is built only from what the site holds:
// the cities PAJASA lists in that country and the apartments on the page, so it never
// claims anything the listings do not show.

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const prose = 'text-base leading-relaxed text-[#3F3F3F]/85';

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function list(names: string[]): string {
  if (names.length <= 1) return names[0] || '';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

export function CountryGuide({ country, items }: { country: CountryLocation; items: BackendProperty[] }) {
  const name = country.country;
  const cities = country.cities;
  const cityNames = cities.map((c) => c.name);
  const india = country.code === 'in';

  // Apartment mix on this page: "1 BHK" -> 3
  const mix = new Map<string, number>();
  for (const p of items) {
    const t = apartmentTypeBucket(transformBackendProperty(p));
    if (t) mix.set(t, (mix.get(t) || 0) + 1);
  }
  const mixText = list([...mix].map(([t, n]) => `${plural(n, `${t} apartment`)}`));

  const faqs: [string, string][] = [
    [
      `Which cities in ${name} does PAJASA cover?`,
      `PAJASA currently lists service apartments in ${list(cityNames)}. Open a city to see its apartments, areas and current availability.`,
    ],
    [
      `How many service apartments are listed in ${name}?`,
      `This page shows ${plural(items.length, 'apartment')}${mixText ? `: ${mixText}` : ''}. The list is updated as new apartments are added to the PAJASA portfolio.`,
    ],
    [
      `Can I book a service apartment in ${name} for a long stay?`,
      `Yes. Stays run from a few nights to several months. Send your dates, the number of guests and the area you prefer, and the PAJASA team will reply with apartments that fit and a quote.`,
    ],
    [
      `Do you provide invoices for company bookings?`,
      india
        ? 'Yes. Corporate bookings in India receive GST-compliant tax invoices, so your company can claim the input tax credit.'
        : 'Yes. Corporate bookings receive a proper invoice in the company name. Mention any billing requirements when you enquire.',
    ],
  ];

  return (
    <div className="mt-16">
      <div className="py-14 sm:py-16 border-t border-[#E8E8E8] bg-[#FAFAF8]">
        <section className={wrap}>
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#F59A16] mb-3">{name} guide</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight mb-5">
              Service apartments in {name} for business and long stays
            </h2>
            <div className="space-y-4">
              <p className={prose}>
                PAJASA arranges fully furnished service apartments in {name} for business travellers, project teams,
                relocating employees and families who need more space than a hotel room. Each apartment comes with a
                living area and kitchen, so a stay of a few weeks or a few months feels like home rather than a hotel.
              </p>
              <p className={prose}>
                Right now this page lists {plural(items.length, 'apartment')} in {list(cityNames)}
                {mixText ? `, including ${mixText}` : ''}. Every listing shows its bedrooms, bathrooms, guest capacity
                and nightly rate, so you can compare options before you enquire.
              </p>
              <p className={prose}>
                Companies book through a single point of contact: share the dates, the number of guests and the
                office or area your team needs to reach, and PAJASA sends matching apartments with a quote.
                {india ? ' Bookings come with GST-compliant invoices for input tax credit.' : ' Corporate bookings are invoiced in the company name.'}
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="py-14 sm:py-16 border-t border-[#E8E8E8] bg-white">
        <section className={wrap}>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight mb-6">
            Cities we cover in {name}
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {cities.map((c) => (
              <li key={c.slug} className="rounded-2xl border border-[#E8E8E8] bg-[#FAFAF8] p-4">
                <Link href={c.slug} className="font-bold text-[#3F3F3F] hover:text-[#F59A16]">
                  Service apartments in {c.name}
                </Link>
                {c.locations && c.locations.length > 0 && (
                  <p className="mt-1 text-sm text-[#3F3F3F]/70">
                    Popular areas: {list(c.locations.slice(0, 4).map((l) => l.name))}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="py-14 sm:py-16 border-t border-[#E8E8E8] bg-[#FAFAF8]">
        <section className={wrap}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight mb-6">
              FAQs about service apartments in {name}
            </h2>
            <dl className="space-y-5">
              {faqs.map(([q, a]) => (
                <div key={q}>
                  <dt className="font-bold text-[#3F3F3F]">{q}</dt>
                  <dd className={`${prose} mt-1`}>{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      <CityEnquiry cityName={name} />
    </div>
  );
}
