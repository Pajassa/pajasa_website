import { typeTitle } from '@/lib/utils';

/**
 * H1 and H2 for city, area and apartment-type pages, from the SEO heading templates:
 *   City H1  Service Apartments in {City}
 *   City H2  Fully Furnished 1, 2 & 3 BHK Service Apartments in {City}
 *   Area H1  Service Apartments in {Area}, {City}
 *   Area H2  Furnished Service Apartments in {Area} for Short & Long Stays
 *   Type H1  {Type} Service Apartments in {Area}, {City}   (city type page: … in {City})
 *   Type H2  per type below, ending "in {Area}"             (city type page: "in {City}")
 */
const TYPE_H2: Record<string, (place: string) => string> = {
  Studio: (p) => `Studio service apartments in ${p} for monthly basis in ${p}`,
  '1 RK': (p) => `Fully Furnished 1 RK Service Apartments for Short & Long Stays in ${p}`,
  '1 BHK': (p) => `1 BHK Service Apartments for Short & Long Stays in ${p}`,
  '2 BHK': (p) => `2 BHK Service Apartments for Families & Business Travellers in ${p}`,
  '3 BHK': (p) => `3 BHK Service Apartments for Families & Group Stays in ${p}`,
  '4 BHK+': (p) => `4 BHK Service Apartments for Large Families & Group Stays in ${p}`,
};

export function locationHeadings({ city, area, type }: { city: string; area?: string; type?: string }) {
  // An area named like its city (e.g. a one-part URL) is shown once
  const hasArea = Boolean(area && area.toLowerCase() !== city.toLowerCase());
  const place = hasArea ? area! : city;
  const fullPlace = hasArea ? `${area}, ${city}` : city;
  const typeLabel = type ? typeTitle(type) : '';
  const serviceWord = fullPlace.toLowerCase() === 'trichy' && type === '1 BHK' ? 'Serviced' : 'Service';
  const h1 = `${typeLabel ? `${typeLabel} ` : ''}${serviceWord} Apartments in ${fullPlace}`;
  const h2 = type && TYPE_H2[type]
    ? TYPE_H2[type](place)
    : hasArea
      ? `Furnished Service Apartments in ${place} for Short & Long Stays`
      : `Fully Furnished 1, 2 & 3 BHK Service Apartments in ${city}`;
  return { h1, h2, typeLabel, fullPlace, serviceWord };
}
