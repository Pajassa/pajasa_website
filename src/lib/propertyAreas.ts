import type { BackendProperty } from '@/lib/api';

export function areaDisplayName(area: string, city: string): string {
  if (!city) return area.trim();
  const cityRe = new RegExp(`[,\\s]+${city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
  const name = area.trim().replace(cityRe, '').trim();
  // "South Mumbai" is an area in its own right: don't shorten it to "South".
  if (/^(south|north|east|west|central|navi|new|old)$/i.test(name)) {
    return area.trim().replace(/(^|\s)([a-z])/g, (_, gap, letter) => gap + letter.toUpperCase());
  }
  return name;
}

export function propertyArea(property: BackendProperty, city: string): string {
  const neighborhood = areaDisplayName(property.neighborhood || '', city);
  if (neighborhood) return neighborhood;
  return '';
}

export function propertyAreas(items: BackendProperty[], city: string): string[] {
  const spellings = new Map<string, Map<string, number>>();
  for (const property of items) {
    const area = propertyArea(property, city);
    if (!area) continue;
    const key = area.toLowerCase().replace(/[^a-z0-9]/g, '');
    const variants = spellings.get(key) ?? new Map<string, number>();
    variants.set(area, (variants.get(area) ?? 0) + 1);
    spellings.set(key, variants);
  }
  return [...spellings.values()]
    .map((variants) => [...variants.entries()].sort((a, b) => b[1] - a[1])[0][0])
    .sort((a, b) => a.localeCompare(b));
}
