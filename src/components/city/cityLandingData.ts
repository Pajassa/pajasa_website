// Fills a city landing design with the city's properties from the backend:
// property cards, the "Search by area" options, the apartment-type checkboxes
// and the "Showing N Properties" count. Card markup follows the approved design.
import type { BackendProperty } from '@/lib/api';
import { getImageProps } from 'next/image';
import { getImageUrl, transformBackendProperty } from '@/lib/api';
import { PER_PAGE } from '@/components/property/CityContent';
import { cityPagerHtml } from '@/components/city/cityPager';
import { APARTMENT_TYPES, apartmentType, apartmentTypeBucket, formatCurrency } from '@/lib/utils';
import { locationHeadings } from '@/lib/locationHeadings';
import { propertyArea, propertyAreas } from '@/lib/propertyAreas';
import { areaHasPage, areaPath, areaSlug } from '@/lib/areaLinks';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

const PIN =
  '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>';

// Same icons as the homepage card (lucide Home, Bath, Users)
const icon = (body: string) =>
  `<svg class="w-3.5 h-3.5 shrink-0 text-slate-500" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const HOME = '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>';
const BATH =
  '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" x2="8" y1="5" y2="7"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="7" x2="7" y1="19" y2="21"/><line x1="17" x2="17" y1="19" y2="21"/>';
const USERS =
  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>';

function linkAreaPills(template: string, city: string): string {
  const marker = `<!-- More ${city} areas pill tags -->`;
  const start = template.indexOf(marker);
  const end = template.indexOf('<!-- SECTION D:', start);
  if (start < 0 || end < 0) return template;
  const section = template.slice(start, end).replace(/<span class="([^"]+)">([^<]+)<\/span>/g, (pill, classes: string, name: string) =>
    !areaHasPage(city, name) ? pill
      : `<a href="${esc(areaPath(city.toLowerCase(), name))}" class="${classes} hover:border-[#F59A16] hover:text-[#F59A16] transition-colors">${name}</a>`);
  return template.slice(0, start) + section + template.slice(end);
}

function linkAreaCardHeadings(template: string, city: string): string {
  const start = template.indexOf(`<!-- SECTION C: Where to stay in ${city} -->`);
  const end = template.indexOf('<!-- SECTION D:', start);
  if (start < 0 || end < 0) return template;
  const section = template.slice(start, end).replace(
    /(<h3 class="[^"]+">Service apartments in )([^<]+)(<\/h3>)/g,
    (_, opening: string, names: string, closing: string) => opening + names.split(/(, | and )/).map((part) =>
      part === ', ' || part === ' and ' ? part : `<a href="${esc(areaPath(city.toLowerCase(), part))}" class="hover:text-[#F59A16] hover:underline">${part}</a>`,
    ).join('') + closing,
  );
  return template.slice(0, start) + section + template.slice(end);
}

const OFFICE_AREAS: Record<string, Record<string, string>> = {
  Mumbai: {
    SEEPZ: 'Andheri',
    'MIDC Andheri': 'Andheri',
    'NESCO IT Park': 'Goregaon',
    'Bombay Exhibition Centre': 'Goregaon',
    'Mindspace Malad': 'Malad',
    'Peninsula Business Park': 'Lower Parel',
    'Kamala Mills': 'Lower Parel',
    'Bandra Kurla Complex': 'BKC',
    'Nariman Point': 'Nariman Point',
    'IIT Bombay': 'Powai',
  },
  Pune: {
    'Rajiv Gandhi Infotech Park': 'Hinjewadi',
    'EON IT Park': 'Kharadi',
    'World Trade Center Pune': 'Kharadi',
    'Magarpatta Cybercity': 'Magarpatta',
    'Balewadi High Street': 'Balewadi',
    'Cerebrum IT Park': 'Kalyani Nagar',
    'Commerzone Yerwada': 'Yerwada',
    'SP Infocity': 'Hadapsar',
  },
};

function linkOfficePills(template: string, city: string): string {
  const start = template.indexOf(`<!-- Business parks and offices near our ${city} apartments -->`);
  const end = template.indexOf('<!-- SECTION E:', start);
  if (start < 0 || end < 0) return template;
  const section = template.slice(start, end).replace(
    /<button type="button" onclick="openEnquireModal\('[^']+'\)" class="([^"]+)">([^<]+)<\/button>/g,
    (original, classes: string, label: string) => {
      const office = label.replace(/^Service apartments near /, '');
      const area = OFFICE_AREAS[city]?.[office];
      return area
        ? `<a href="${esc(areaPath(city.toLowerCase(), area))}" class="${classes.replace(' cursor-pointer', '')} hover:text-[#F59A16]">${label}</a>`
        : original;
    },
  );
  return template.slice(0, start) + section + template.slice(end);
}

/** Render only the requested page on initial load; filters can request all cards later. */
export function renderCityCards(items: BackendProperty[], city: string, page?: number): string {
  // Group spelling variants ("Kalyani Nagar" / "Kalyaninagar") under the most common label
  const raw = items.map((p) => propertyArea(p, city));
  const key = (a: string) => a.toLowerCase().replace(/[^a-z0-9]/g, '');
  const counts = new Map<string, Map<string, number>>();
  raw.forEach((a) => {
    const m = counts.get(key(a)) ?? new Map<string, number>();
    m.set(a, (m.get(a) ?? 0) + 1);
    counts.set(key(a), m);
  });
  const label = (a: string) => [...counts.get(key(a))!.entries()].sort((x, y) => y[1] - x[1])[0][0];

  // Filter the initial HTML down to the visible page.
  const onPage = (i: number) => page === undefined || (i >= (page - 1) * PER_PAGE && i < page * PER_PAGE);

  const cards = items.flatMap((bp, i) => {
    if (!onPage(i)) return [];
    const p = transformBackendProperty(bp);
    const area = label(raw[i]);
    const linkedArea = areaSlug(area) === areaSlug(city)
      ? esc(area)
      : `<a href="${esc(areaPath(city.toLowerCase(), area))}" class="hover:underline">${esc(area)}</a>`;
    const href = esc(p.href || `/properties/${p.slug}`);
    const alt = esc(p.imageAlts?.[p.images?.[0]] ?? p.title);
    const imageProps = getImageProps({
      src: getImageUrl(p.images?.[0]),
      alt,
      width: 640,
      height: 400,
      sizes: '(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw',
      loading: 'lazy',
    }).props;
    const img = esc(imageProps.src);
    const srcSet = esc(imageProps.srcSet || '');
    const sizes = esc(imageProps.sizes || '');
    const title = esc(p.title);
    const price = p.pricePerNight
      ? `<span class="font-display font-extrabold text-xl text-[#3F3F3F]">${esc(formatCurrency(p.pricePerNight))}</span><span class="text-xs font-medium text-slate-500"> / per night</span>`
      : `<span class="font-display font-bold text-base text-[#3F3F3F]">Price on request</span>`;
    return [`
            <article data-area="${esc(area)}" data-type="${esc(apartmentTypeBucket(p))}" class="property-card bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <a href="${href}" class="block relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#EFECE4] to-[#E8E8E8]">
                  <img src="${img}" srcset="${srcSet}" sizes="${sizes}" width="640" height="400" loading="lazy" decoding="async" alt="${alt}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div class="absolute top-3 left-3 flex items-center gap-2">
                    <span class="px-2.5 py-1 rounded-lg bg-[#F59A16] text-[#1f1f1f] text-xs font-bold">${esc(apartmentType(p))}</span>
                  </div>
                </a>
                <div class="p-5">
                  <div class="flex items-center gap-1.5 text-xs font-semibold text-[#F59A16] mb-1">
                    ${PIN}
                    <span class="truncate">${linkedArea}</span>
                  </div>
                  <h3 class="font-display font-bold text-lg text-[#3F3F3F] group-hover:text-[#e08a0b] transition-colors break-words"><a href="${href}">${title}</a></h3>
                  <div class="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                    <div>${price}</div>
                    <a href="${href}#booking-form" class="inline-flex items-center justify-center gap-2 rounded-full bg-[#f3bd5c] px-5 py-2.5 text-sm font-bold text-[#172033] shadow-sm hover:bg-[#e9a735] transition-colors whitespace-nowrap">Enquire Now <span aria-hidden="true">→</span></a>
                  </div>
                </div>
              </div>
              <div class="px-5 py-3.5 bg-[#FAFAF8] border-t border-[#E8E8E8] grid grid-cols-3 divide-x divide-[#E8E8E8] text-center text-xs font-semibold text-[#3F3F3F]">
                <span class="flex items-center justify-center gap-1.5 whitespace-nowrap pr-2">${icon(HOME)}${plural(p.bedrooms || 1, 'Bedroom')}</span>
                <span class="flex items-center justify-center gap-1.5 whitespace-nowrap px-2">${icon(BATH)}${plural(p.bathrooms || 1, 'Bath')}</span>
                <span class="flex items-center justify-center gap-1.5 whitespace-nowrap pl-2">${icon(USERS)}${plural(p.maxGuests || 2, 'Guest')}</span>
              </div>
            </article>`];
  });

  return cards.join('\n');
}

/** Area label: the listing's neighbourhood (minus a trailing city name), else the area part of its URL. */
export function buildCityLandingHtml(
  template: string,
  city: string,
  items: BackendProperty[],
  page = 1,
  basePath = '/',
  cityId?: number,
  totalCount = items.length,
  itemsArePage = false,
  type = '',
): string {
  const cards = renderCityCards(items, city, itemsArePage ? undefined : page);
  const totalPages = Math.ceil(totalCount / PER_PAGE);

  const areas = propertyAreas(items, city);
  const typeBoxes = APARTMENT_TYPES.map(
    (t) => `
                <label class="flex items-center gap-2.5 cursor-pointer hover:text-[#3F3F3F]">
                  <input type="checkbox" value="${esc(t)}"${t === type ? ' checked' : ''} class="apt-type-checkbox w-4 h-4 rounded border-slate-300 text-[#F59A16] focus:ring-[#F59A16]" />
                  <span>${esc(t)}</span>
                </label>`,
  );
  const n = totalCount;

  return linkOfficePills(linkAreaCardHeadings(linkAreaPills(template, city), city), city)
    .replace(
      '<!--CITY_CARDS-->',
      cards + `\n          </div>\n          <div id="cityPagination" data-base="${esc(basePath)}" data-page="${page}" data-total="${n}" data-city-id="${cityId ?? ''}" data-type="${esc(type)}" class="mt-8">${cityPagerHtml(basePath, page, totalPages)}`,
    )
    .replaceAll('<!--CITY_AREAS-->', areas.map((a) => `\n                <option value="${esc(a)}">${esc(a)}</option>`).join(''))
    .replace('<!--CITY_TYPES-->', typeBoxes.join('') + '\n              ')
    .replace('<!--CITY_COUNT-->', `Showing ${n} ${n === 1 ? 'Property' : 'Properties'}`)
    // Listings heading (H2) from the SEO heading templates, like every other city page
    .replace(`Luxury Service Apartments in ${city}`, esc(locationHeadings({ city, type }).h2));
}
