import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';
import { transformBackendProperty, type BackendCity, type BackendProperty } from '@/lib/api';
import { parseCityContent, pickLayout, Block, Section, Group } from '@/lib/cityContent';
import { areaDisplayName } from '@/lib/propertyAreas';
import { apartmentTypeBucket, formatCurrency } from '@/lib/utils';
import { CityEnquiryForm } from '@/components/property/CityEnquiryForm';
import { visiblePageNumbers } from '@/components/city/cityPager';

// WP Rentals option wp_estate_prop_no
export const PER_PAGE = 12;

export function Pagination({ basePath, page, totalPages }: { basePath: string; page: number; totalPages: number }) {
  const href = (n: number) => (n === 1 ? basePath : `${basePath}page/${n}/`);
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-2">
      {page > 1 && <Link href={href(page - 1)} rel="prev" className="px-3 py-1.5 rounded-lg border border-[#E8E8E8] bg-white text-xs font-bold hover:text-[#F59A16]">«</Link>}
      {visiblePageNumbers(page, totalPages).map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? 'page' : undefined}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold ${n === page ? 'bg-[#F59A16] border-[#F59A16] text-[#3F3F3F]' : 'bg-white border-[#E8E8E8] hover:text-[#F59A16]'}`}
        >
          {n}
        </Link>
      ))}
      {page < totalPages && <Link href={href(page + 1)} rel="next" className="px-3 py-1.5 rounded-lg border border-[#E8E8E8] bg-white text-xs font-bold hover:text-[#F59A16]">»</Link>}
    </nav>
  );
}

const FAQ_CITY_LINKS: [string, string][] = [
  ['/in/mumbai/', 'Mumbai'],
  ['/in/hyderabad/', 'Hyderabad'],
  ['/in/pune/', 'Pune'],
  ['/in/chennai/', 'Chennai'],
  ['/in/new-delhi/', 'Delhi'],
  ['/in/gurugram/', 'Gurugram'],
  ['/in/noida/', 'Noida'],
  ['/in/bengaluru/', 'Bengaluru'],
];

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const prose = 'city-prose text-[15px] leading-relaxed text-[#3F3F3F]/90';
const small = '!text-sm !text-[#3F3F3F]/80';

const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const avg = (ns: number[]) => (ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : 0);

function Html({ html, className = '' }: { html: string; className?: string }) {
  return <div className={`${prose} ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

function Chips({ items, label }: { items: string[]; label?: string }) {
  return (
    <div>
      {label && <p className="text-sm font-bold text-[#3F3F3F] mb-3">{label}</p>}
      <div className="flex flex-wrap gap-2">
        {items.map((c) => (
          <span key={c} className="px-3.5 py-1.5 rounded-full border border-[#E8E8E8] bg-white text-xs font-medium text-[#3F3F3F]">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- blocks ---------- */

// Lists become price rows, chips or bullets depending on what they hold.
function List({ items, compact }: { items: string[]; compact?: boolean }) {
  const texts = items.map(plain);
  if (texts.every((t) => t.includes(':')) && texts.filter((t) => t.includes('₹')).length * 2 >= texts.length) {
    return (
      <dl className="max-w-3xl divide-y divide-[#E8E8E8] border-y border-[#E8E8E8]">
        {texts.map((t) => {
          const i = t.indexOf(':');
          return (
            <div key={t} className="flex items-baseline justify-between gap-6 py-3 text-sm">
              <dt className="text-[#3F3F3F]">{t.slice(0, i)}</dt>
              <dd className="font-bold text-[#3F3F3F] text-right max-w-[60%]">{t.slice(i + 1).trim()}</dd>
            </div>
          );
        })}
      </dl>
    );
  }
  if (texts.every((t) => t.length <= 48)) {
    return (
      <div className="flex flex-wrap gap-2">
        {items.map((it, j) => (
          <span key={j} className="px-3.5 py-1.5 rounded-full border border-[#E8E8E8] bg-white text-xs font-medium text-[#3F3F3F]" dangerouslySetInnerHTML={{ __html: it }} />
        ))}
      </div>
    );
  }
  return (
    <ul className={`grid gap-x-8 gap-y-2.5 ${compact || items.length < 6 ? '' : 'md:grid-cols-2'}`}>
      {items.map((it, j) => (
        <li key={j} className="flex gap-3">
          <span className="mt-[0.6rem] w-1.5 h-1.5 rounded-full bg-[#F59A16] shrink-0" aria-hidden="true" />
          <span className={`${prose} ${small}`} dangerouslySetInnerHTML={{ __html: it }} />
        </li>
      ))}
    </ul>
  );
}

// "Title: text" lists: small cards when short (PDF "What you get"), larger cards otherwise.
function Features({ items }: { items: { title: string; html: string }[] }) {
  const compact = avg(items.map((it) => plain(it.html).length)) < 170;
  const cols = compact
    ? items.length % 3 === 0 && items.length < 9 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'
    : 'md:grid-cols-2 lg:grid-cols-3';
  return (
    <div className={`grid gap-3 ${cols}`}>
      {items.map((it, j) => (
        <div key={j} className={`rounded-2xl border border-[#E8E8E8] bg-white ${compact ? 'p-4' : 'p-6'} hover:border-[#F59A16]/60 transition`}>
          {it.title && <h4 className={`font-bold text-[#3F3F3F] leading-snug ${compact ? 'text-[15px] mb-1' : 'text-lg mb-2'}`}>{it.title}</h4>}
          <Html html={it.html} className={small} />
        </div>
      ))}
    </div>
  );
}

function Blocks({ blocks, narrow, compact }: { blocks: Block[]; narrow?: boolean; compact?: boolean }) {
  return (
    <div className={compact ? 'space-y-3' : 'space-y-5'}>
      {blocks.map((b, i) => {
        if (b.kind === 'html') return <Html key={i} html={b.html} className={`${narrow ? 'max-w-3xl' : ''} ${compact ? small : ''}`} />;
        if (b.kind === 'table')
          return (
            <div key={i} className="overflow-x-auto rounded-2xl border border-[#E8E8E8] bg-white">
              <Html html={b.html} className="city-table" />
            </div>
          );
        if (b.kind === 'checklist') return <List key={i} items={b.items} compact={compact} />;
        return <Features key={i} items={b.items} />;
      })}
    </div>
  );
}

/* ---------- groups (H3s) ---------- */

const isRich = (g: Group) => g.blocks.some((b) => b.kind !== 'html');

// H3 with a list, table or cards: its own sub-heading block, like
// "Business parks and offices near our Mumbai apartments".
function SubSection({ g }: { g: Group }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[#3F3F3F] leading-snug mb-3">{g.title}</h3>
      <Blocks blocks={g.blocks} narrow />
    </div>
  );
}

// Consecutive text-only H3s: top-rule columns when short (PDF "length of stay"),
// white cards when longer (PDF "Where to stay").
function TextGroups({ groups }: { groups: Group[] }) {
  const n = groups.length;
  const a = avg(groups.map((g) => g.textLength));

  if (n >= 3 && a < 520) {
    const cols = n === 3 || n === 6 ? 'lg:grid-cols-3' : n >= 5 && n % 5 === 0 ? 'lg:grid-cols-5' : 'lg:grid-cols-4';
    return (
      <div className={`grid gap-x-6 gap-y-8 sm:grid-cols-2 ${cols}`}>
        {groups.map((g) => (
          <div key={g.title} className="border-t-2 border-[#3F3F3F] pt-4">
            <h3 className="text-base font-bold text-[#3F3F3F] leading-snug mb-2">{g.title}</h3>
            <Blocks blocks={g.blocks} compact />
          </div>
        ))}
      </div>
    );
  }

  const three = n >= 3 && a < 900;
  const cols = n === 1 ? '' : three
    ? 'md:grid-cols-2 lg:grid-cols-3 lg:[&>*:last-child:nth-child(3n+1)]:col-span-3'
    : 'md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2';
  return (
    <div className={`grid gap-4 ${cols}`}>
      {groups.map((g) => (
        <article key={g.title} className="rounded-2xl border border-[#E8E8E8] bg-white p-6 hover:border-[#F59A16]/60 transition">
          <h3 className="text-lg font-bold text-[#3F3F3F] leading-snug mb-3">{g.title}</h3>
          <Blocks blocks={g.blocks} compact />
        </article>
      ))}
    </div>
  );
}

function Groups({ groups }: { groups: Group[] }) {
  const runs: (Group | Group[])[] = [];
  for (const g of groups) {
    const last = runs[runs.length - 1];
    if (isRich(g)) runs.push(g);
    else if (Array.isArray(last)) last.push(g);
    else runs.push([g]);
  }
  return (
    <div className="space-y-12">
      {runs.map((r, i) => (Array.isArray(r) ? <TextGroups key={i} groups={r} /> : <SubSection key={i} g={r} />))}
    </div>
  );
}

function Faq({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <div itemScope itemType="https://schema.org/FAQPage" className="border-t border-[#E8E8E8]">
      {items.map(([q, a]) => (
        <details key={q} itemScope itemProp="mainEntity" itemType="https://schema.org/Question" className="group border-b border-[#E8E8E8]">
          <summary itemProp="name" className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 text-base font-semibold text-[#3F3F3F] hover:text-[#F59A16] [&::-webkit-details-marker]:hidden">
            {q}
            <span className="text-xl font-bold text-[#F59A16] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer" className="pb-5 pr-8">
            <div itemProp="text" className={prose}>{a}</div>
          </div>
        </details>
      ))}
    </div>
  );
}

/* ---------- sections (H2s) ---------- */

const isStack = (s: Section) => s.groups.length === 0;

function SectionContent({ s }: { s: Section }) {
  if (pickLayout(s, 0) === 'faq') {
    return (
      <div className="max-w-3xl">
        <Faq items={s.groups.map((g) => [g.title, <Blocks key={g.title} blocks={g.blocks} />])} />
      </div>
    );
  }
  return <Groups groups={s.groups} />;
}

function Band({ white, children }: { white: boolean; children: React.ReactNode }) {
  return <div className={`py-14 sm:py-16 border-t border-[#E8E8E8] ${white ? 'bg-white' : ''}`}>{children}</div>;
}

function FullSection({ s, white }: { s: Section; white: boolean }) {
  return (
    <Band white={white}>
      <section id={s.id} className={`${wrap} scroll-mt-32`}>
        <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-[#3F3F3F] tracking-tight leading-tight max-w-3xl">{s.title}</h2>
        {s.intro.length > 0 && (
          <div className="mt-4">
            <Blocks blocks={s.intro} narrow />
          </div>
        )}
        {s.groups.length > 0 && (
          <div className={s.intro.length ? 'mt-10' : 'mt-6'}>
            <SectionContent s={s} />
          </div>
        )}
        {s.chips.length > 0 && (
          <div className="mt-10">
            <Chips items={s.chips} label="Popular searches" />
          </div>
        )}
      </section>
    </Band>
  );
}

// Two short text-only sections side by side (PDF "Getting around" / "Staying safe").
function PairedSections({ pair, white }: { pair: Section[]; white: boolean }) {
  return (
    <Band white={white}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
        {pair.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-32">
            <h2 className="text-2xl sm:text-[1.7rem] font-extrabold text-[#3F3F3F] tracking-tight leading-tight mb-4">{s.title}</h2>
            <Blocks blocks={s.intro} compact />
            {s.chips.length > 0 && (
              <div className="mt-8">
                <Chips items={s.chips} label="Popular searches" />
              </div>
            )}
          </section>
        ))}
      </div>
    </Band>
  );
}

interface CityStats {
  count: number;
  minPrice?: number;
  type?: string;
}

/** Stats for the guide tiles. Pass the apartment type the page is filtered to, if any. */
export function getCityStats(allProperties: BackendProperty[], type = ''): CityStats {
  const properties = type
    ? allProperties.filter((p) => apartmentTypeBucket(transformBackendProperty(p)) === type)
    : allProperties;
  let minPrice: number | undefined;
  for (const { price, price_after_label } of properties) {
    const unit = price_after_label?.replace(/^\//, '').trim().toLowerCase();
    if (unit && !['night', 'nightly', 'per night'].includes(unit)) continue;
    if (Number.isFinite(price) && price > 0 && (minPrice === undefined || price < minPrice)) {
      minPrice = price;
    }
  }
  return { count: properties.length, minPrice, type: type || undefined };
}

interface CityGuideProps {
  city: BackendCity;
  countryCode: string;
  stats: CityStats;
  parentName?: string;
}

export function CityGuide({
  city,
  countryCode,
  stats,
  parentName,
  content = parseCityContent(city.description),
  showDetails = false,
}: CityGuideProps & { content?: ReturnType<typeof parseCityContent>; showDetails?: boolean }) {
  const locationName = areaDisplayName(city.name, parentName || '');
  const place = parentName ? `${locationName}, ${parentName}` : locationName;
  const [first] = content.sections;
  const intro = [...content.lead, ...(first?.intro ?? [])];
  const tiles = [
    [`${stats.type ? `${stats.type} apartments` : 'Apartments'} in ${locationName}`, stats.count.toLocaleString('en-IN')],
    ['Nightly rates from', stats.minPrice === undefined ? 'On request' : formatCurrency(stats.minPrice)],
    ['Stay lengths', 'Daily to monthly'],
    ['Invoicing', countryCode.toLowerCase() === 'in' ? 'GST-compliant' : 'On request'],
  ];

  return (
    <div className="py-14 sm:py-16 border-t border-[#E8E8E8] bg-[#FAFAF8]">
      <section id={first?.id} className={`${wrap} scroll-mt-32`}>
        <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-10 items-start">
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#F59A16] mb-3">{locationName} guide</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3F3F3F] tracking-tight leading-tight mb-5">
              {first?.title || `Luxury Service Apartments in ${place}`}
            </h2>
            {intro.length > 0 ? <Blocks blocks={intro} /> : (
              <p className={prose}>
                Explore furnished serviced apartments in {place} for business trips, relocations and extended stays.
                Compare the available apartments and request a corporate quote for your dates.
              </p>
            )}
          </div>
          <div className="space-y-3 lg:sticky lg:top-32">
            <dl className="grid grid-cols-2 gap-3">
              {tiles.map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-[#E8E8E8] bg-white p-4 sm:p-5">
                  <dt className="text-xs text-[#3F3F3F]/60 mb-1">{label}</dt>
                  <dd className="text-lg sm:text-xl font-extrabold text-[#3F3F3F]">{value}</dd>
                </div>
              ))}
            </dl>
            <a href="#enquire" className="block text-center rounded-xl bg-[#F59A16] hover:bg-[#E08905] text-[#3F3F3F] font-bold py-3 transition">
              Get a corporate quote
            </a>
          </div>
        </div>
        {showDetails && first && first.groups.length > 0 && (
          <div className="mt-14">
            <SectionContent s={first} />
          </div>
        )}
        {showDetails && first && first.chips.length > 0 && (
          <div className="mt-10">
            <Chips items={first.chips} label="Popular searches" />
          </div>
        )}
      </section>
    </div>
  );
}

export function CityEnquiry({ cityName, areaName }: { cityName: string; areaName?: string }) {
  const location = areaName ? `${areaName}, ${cityName}` : cityName;

  return (
    <section id="enquire" aria-labelledby="quote-heading" className="scroll-mt-28 border-t border-[#E8E8E8] bg-[#FBF8F3] py-12 sm:py-16">
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14`}>
        <div>
          <div className="flex items-center" aria-hidden="true">
            <span className="rounded-full border-2 border-[#F59A16] px-4 py-1.5 text-sm font-bold text-[#1E3A4C] sm:text-base">Get in Touch</span>
            <span className="h-0.5 w-24 bg-[#F59A16] sm:w-36" />
          </div>
          <h2 id="quote-heading" className="mt-5 max-w-lg text-3xl font-extrabold leading-[1.1] tracking-tight text-[#1E3A4C] sm:text-[2.6rem]">
            Request a corporate quote for <span className="text-[#F59A16]">{location}</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#1E3A4C]/85 sm:text-lg">
            Share your requirements and get a customized quote for your business stay.
          </p>
          <div className="mt-6 flex flex-col items-start gap-2 border-l-2 border-[#F59A16] pl-4 sm:pl-5">
            <a href="mailto:info@pajasaapartments.com" className="inline-flex min-h-12 max-w-full items-center gap-4 font-semibold text-[#1E3A4C] hover:text-[#A15B00] sm:text-lg">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#F5EBDC]">
                <Mail aria-hidden="true" className="size-5 text-[#1E3A4C]" strokeWidth={2.25} />
              </span>
              <span className="break-all sm:break-normal">info@pajasaapartments.com</span>
            </a>
            <a href="tel:+917738777602" className="inline-flex min-h-12 items-center gap-4 font-semibold text-[#1E3A4C] hover:text-[#A15B00] sm:text-lg">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#F5EBDC]">
                <Phone aria-hidden="true" className="size-5 text-[#1E3A4C]" strokeWidth={2.25} />
              </span>
              +91 7738777602
            </a>
          </div>
        </div>
        <CityEnquiryForm key={location} cityName={cityName} areaName={areaName} />
      </div>
    </section>
  );
}

// City description (from the dashboard) laid out section by section,
// followed by the FAQ block from wprentals-child/taxonomy.php.
export function CityContent({ guideOnly = false, ...guide }: CityGuideProps & { guideOnly?: boolean }) {
  const { city, parentName } = guide;
  const t = city.slug.charAt(0).toUpperCase() + city.slug.slice(1);
  const faqs: [string, React.ReactNode][] = [
    [`Q1: What is a serviced apartment in ${t}?`, <>A serviced apartment is a fully furnished accommodation that offers hotel-like amenities such as housekeeping, Wi-Fi, security, and utilities. Unlike hotels, they come with a kitchen and more space, making them ideal for both short and long stays. {t}. Please mail from your corporate ID to <a href="mailto:info@pajasaapartments.com">info@pajasaapartments.com</a> for best discounts.</>],
    [`Q2: How are serviced apartments different from hotels in ${t}`, <>Serviced apartments provide more privacy, larger living space, and cost savings on long stays. You also get the flexibility to cook your own meals, which is not usually possible in hotels. {t}.</>],
    [`Q3:Are serviced apartments in ${t}suitable for corporate stays?`, <>Yes, serviced apartments are highly popular among business travelers. They offer proximity to business districts like Bandra Kurla Complex (BKC), Lower Parel, and Andheri, along with reliable internet and work-friendly setups.</>],
    [`Q4: Do serviced apartments in ${t} offer short-term rentals?`, <>Absolutely. Many serviced apartments in {t}are available for daily, weekly, or monthly rent, making them flexible for both tourists and professionals visiting the city</>],
    [`Q5: Do serviced apartments in ${t} provide housekeeping and maintenance?`, <>Yes, housekeeping is included in most serviced apartments in {t}usually offered daily or weekly. Maintenance support is also provided so guests can enjoy a hassle-free stay.</>],
    ['Q6: In which cities does PAJASA Apartments operate?', <>PAJASA offers verified serviced apartments in major cities like {FAQ_CITY_LINKS.map(([href, name]) => <span key={href}><a href={href} target="_blank" rel="noopener">{name}</a>, </span>)}and <a href="/in/kolkata/" target="_blank" rel="noopener">Kolkata</a>. More cities can be found in our advanced search.</>],
    [`Q7: Is it okay to use a serviced apartment during medical treatment in ${t}?`, <>Yes. Serviced apartments are widely used by patients and families during medical treatments. They are affordable, homely, and located near leading hospitals in {t}, making them an excellent alternative to expensive hotel stays.</>],
  ];

  const content = parseCityContent(city.description);
  const rest = content.sections.slice(1);

  // Pair consecutive text-only sections into two-column bands.
  const bands: Section[][] = [];
  for (let i = 0; i < rest.length; i++) {
    if (isStack(rest[i]) && rest[i + 1] && isStack(rest[i + 1])) {
      bands.push([rest[i], rest[i + 1]]);
      i++;
    } else bands.push([rest[i]]);
  }

  return (
    <div className="mt-16">
      <CityGuide {...guide} content={content} showDetails={!guideOnly} />

      {!guideOnly && bands.map((b, i) =>
        b.length === 2 ? (
          <PairedSections key={b[0].id} pair={b} white={i % 2 === 0} />
        ) : (
          <FullSection key={b[0].id} s={b[0]} white={i % 2 === 0} />
        ),
      )}

      {/* FAQ */}
      {!guideOnly && <div className={`py-14 sm:py-16 border-t border-[#E8E8E8] ${bands.length % 2 === 0 ? 'bg-white' : ''}`}>
        <section className={wrap}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-[#3F3F3F] tracking-tight leading-tight mb-6">FAQs About Serviced Apartments in {t}</h2>
            <Faq items={faqs} />
          </div>
        </section>
      </div>}

      <CityEnquiry cityName={parentName || city.name} areaName={parentName ? areaDisplayName(city.name, parentName) : undefined} />
    </div>
  );
}
