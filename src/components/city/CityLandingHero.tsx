import { SearchCard } from '@/components/home/SearchCard';
import { areaDisplayName } from '@/lib/propertyAreas';
import { typeTitle } from '@/lib/utils';
import { locationHeadings } from '@/lib/locationHeadings';

export function CityLandingHero({ city, area, citySlug, areaHref, countryCode = 'in', initialType = '', cityUri }: {
  city: string;
  /** Full city URI when it is not "country/city" (e.g. "sg") */
  cityUri?: string;
  area?: string;
  citySlug?: string;
  areaHref?: string;
  countryCode?: string;
  initialType?: string;
}) {
  const location = area ? areaDisplayName(area, city) : city;
  const { typeLabel, fullPlace, serviceWord } = locationHeadings({ city, area: area ? location : undefined, type: initialType });
  return (
    <section className="city-landing relative overflow-hidden pt-20 bg-[#F5F1E8] text-[#29264E]">
      {/* Decorative grid behind the hero; fades out toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(41,38,78,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(41,38,78,0.07) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 40%, transparent 100%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 justify-center sm:min-h-[440px] lg:min-h-[460px] px-4 sm:px-10 lg:px-8 py-6 sm:py-10">
        <div className="max-w-xl space-y-3 sm:space-y-5">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            {initialType
              ? <><span className="text-[#F59A16]">{typeLabel}</span> {serviceWord} Apartments in <span className="text-[#F59A16]">{fullPlace}</span></>
              : <>{serviceWord} Apartments in <span className="text-[#F59A16]">{fullPlace}</span></>}
          </h1>
          <p className="text-sm sm:text-lg text-[#3F3F3F] font-medium leading-relaxed">
            {`Fully Furnished ${initialType ? `${typeTitle(initialType)} ` : ''}Service Apartments in ${location} for Business Stays, Relocations & Extended Stays.`}
          </p>
        </div>
        <div className="w-full sm:max-w-sm lg:w-[380px] shrink-0 mx-auto lg:mx-0">
          <SearchCard cityUri={cityUri} city={citySlug || city.toLowerCase().replace(/\s+/g, '-')} cityLabel={city} countryCode={countryCode} initialArea={area ? location : undefined} initialAreaHref={areaHref} initialType={initialType} key={initialType} />
        </div>
      </div>
    </section>
  );
}
