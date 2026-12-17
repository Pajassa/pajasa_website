import type { BackendCity, BackendProperty } from '@/lib/api';

// Older API deployments can include area-only listings in a parent city query.
// Check the location actually assigned to each listing before rendering it.
export function listingsInLocation(items: BackendProperty[], location: BackendCity): BackendProperty[] {
  if (location.taxonomy === 'listing-area' || location.custom_uri?.split('/').filter(Boolean).length === 3) {
    const uriPrefix = `${location.custom_uri?.replace(/^\/+|\/+$/g, '').toLowerCase()}/`;
    const matched = items.filter((item) => item.area_ids?.includes(location.id) ?? (
      item.city_id === location.id || Boolean(location.custom_uri && item.source_uri?.toLowerCase().startsWith(uriPrefix))
    ));
    // An area query only returns listings tagged with that area. When the API leaves out
    // area_ids and the listing's main area is another one (e.g. tagged Kurla and Kurla East),
    // keep the API's answer instead of showing an empty, 404ing area page.
    return matched.length ? matched : items;
  }
  if (items.some((item) => item.city_ids)) {
    return items.filter((item) => item.city_ids?.includes(location.id) ?? item.city_id === location.id);
  }
  const city = location.name.trim().toLocaleLowerCase();
  return items.filter((item) => item.city_name?.trim().toLocaleLowerCase() === city);
}
