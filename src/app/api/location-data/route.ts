import { fetchCityByUri, fetchCities, fetchProperties } from '@/lib/api';
import { areaDisplayName, propertyAreas } from '@/lib/propertyAreas';
import { listingsInLocation } from '@/lib/locationListings';

// Placeholder values some listings carry instead of a real neighbourhood
const NOT_AREAS = new Set(['other', 'others', 'south', 'north', 'east', 'west', 'central', 'na', 'n/a']);

export async function GET(request: Request) {
  const search = new URL(request.url).searchParams;
  const citySlug = search.get('city');
  const country = search.get('country') || 'in';
  const cityId = Number(search.get('city_id'));

  try {
    if (search.get('view') === 'cities') {
      const cities = await fetchCities({ limit: 2000 });
      return Response.json({ items: cities.items });
    }
    if (citySlug && /^[a-z0-9-]+$/.test(citySlug) && /^[a-z]{2}$/.test(country) && search.get('view') === 'areas') {
      const city = await fetchCityByUri(`${country}/${citySlug}`);
      if (!city) return Response.json({ areas: [] }, { status: 404 });
      const [cityProperties, uriProperties, terms] = await Promise.all([
        fetchProperties({ city_id: city.id, limit: 1000, include_children: true }),
        fetchProperties({ uri_prefix: `${country}/${citySlug}`, limit: 1000 }),
        fetchCities({ limit: 2000 }),
      ]);
      const areaTerms = terms.items
        .filter((term) => term.taxonomy === 'listing-area' && (
          term.parent_id === city.id || term.custom_uri?.startsWith(`${country}/${citySlug}/`)
        ))
        .map((term) => areaDisplayName(term.name, city.name));
      // Area terms first so their spelling wins; listing-derived names fill the gaps.
      const tidy = (name: string) => name.trim().replace(/\s+/g, ' ').replace(/(^|\s)([a-z])/g, (_, gap, letter) => gap + letter.toUpperCase());
      const names = [...areaTerms, ...propertyAreas([...cityProperties.items, ...uriProperties.items], city.name)]
        .map(tidy)
        .filter((name) => name.length > 1 && !NOT_AREAS.has(name.toLowerCase()));
      const unique = new Map<string, string>();
      for (const name of names) if (!unique.has(name.toLowerCase())) unique.set(name.toLowerCase(), name);
      return Response.json({ areas: [...unique.values()].sort((a, b) => a.localeCompare(b)) });
    }
    if (Number.isSafeInteger(cityId) && cityId > 0 && search.get('view') === 'cards') {
      const cities = await fetchCities({ limit: 2000 });
      const city = cities.items.find((item) => item.id === cityId);
      if (!city) return Response.json({ items: [], total: 0 }, { status: 404 });
      const properties = await fetchProperties({ city_id: cityId, limit: 1000, sort_by: 'source_order', include_children: true, revalidateSeconds: 300 });
      const items = listingsInLocation(properties.items, city);
      // Let the CDN keep this for a few minutes: the full card list is large and slow to build
      return Response.json({ items, total: items.length }, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600' } });
    }
    return Response.json({ error: 'Invalid location query' }, { status: 400 });
  } catch {
    return Response.json({ error: 'Location data unavailable' }, { status: 502 });
  }
}
