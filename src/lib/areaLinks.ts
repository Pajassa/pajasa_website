import { LOCATIONS_DATA } from '@/config/locationsData';

export const areaSlug = (name: string) => name
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/&/g, ' and ')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const AREA_ALIASES: Record<string, Record<string, string>> = {
  mumbai: {
    'bandra-kurla-complex-bkc': 'bkc',
    'bandra-kurla-complex': 'bkc',
    'hiranandani-gardens': 'powai',
    'peninsula-business-park': 'lower-parel',
    'nesco-it-park': 'goregaon',
  },
  pune: {
    hinjawadi: 'hinjewadi',
    // Area pages whose URL differs from their name
    camp: 'camp-pune',
    'koregaon-park-annexe': 'mundhwa',
    'pimpri-chinchwad': 'dighi',
    'viman-nagar': 'vimannagar',
    magarpatta: 'magarpatta-city',
  },
};

// Areas that are cities of their own on this site (/in/thane/, not /in/mumbai/thane/)
const OWN_CITY_AREAS: Record<string, Record<string, string>> = {
  mumbai: { thane: '/in/thane/', 'navi-mumbai': '/in/navi-mumbai/' },
};

// Areas named in a city's page text that have no page of their own: shown without a link
const AREAS_WITHOUT_PAGE: Record<string, string[]> = {
  pune: ['boat-club-road', 'senapati-bapat-road'],
};

export function areaHasPage(citySlug: string, area: string): boolean {
  return !AREAS_WITHOUT_PAGE[areaSlug(citySlug)]?.includes(areaSlug(area));
}

export function areaPath(citySlug: string, area: string): string {
  const city = areaSlug(citySlug);
  const name = areaSlug(area);
  const ownCity = OWN_CITY_AREAS[city]?.[name];
  if (ownCity) return ownCity;
  const target = AREA_ALIASES[city]?.[name] || name;
  const known = LOCATIONS_DATA.flatMap((country) => country.cities)
    .find((item) => item.slug === `/in/${city}/`)
    ?.locations?.find((item) => areaSlug(item.name) === target);
  return known?.slug || `/in/${city}/${target}/`;
}
