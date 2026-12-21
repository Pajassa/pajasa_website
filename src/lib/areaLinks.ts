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

export function areaPath(citySlug: string, area: string): string {
  const city = areaSlug(citySlug);
  const name = areaSlug(area);
  const target = AREA_ALIASES[city]?.[name] || name;
  const known = LOCATIONS_DATA.flatMap((country) => country.cities)
    .find((item) => item.slug === `/in/${city}/`)
    ?.locations?.find((item) => areaSlug(item.name) === target);
  return known?.slug || `/in/${city}/${target}/`;
}
