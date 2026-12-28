import { conciseTitle } from '@/lib/seoTitle';
import type { Metadata } from 'next';
import { Suspense, cache } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import { LocationListing } from '@/components/property/LocationListing';
import { PropertyDetail } from '@/components/property/PropertyDetail';
import { CityContent, CityEnquiry, CityGuide, getCityStats, PER_PAGE } from '@/components/property/CityContent';
import { fetchCityByUri, fetchPageByUri, fetchProperties, fetchPropertyByUri, getImageUrl, transformBackendProperty } from '@/lib/api';
import { CmsPage } from '@/components/cms/CmsPage';
import { cmsPageMetadata } from '@/lib/pageSeo';
import { JsonLd, SourceCanonical, breadcrumbLd } from '@/lib/seo';
import { cityUriById, listingMetadata, locationMetadata, realAreaUri } from '@/lib/pageTitles';
import { CountryGuide } from '@/components/city/CountryGuide';
import { LOCATIONS_DATA } from '@/config/locationsData';
import { TYPE_PAGE_TITLES } from '@/config/typePageTitles';

// "in/mumbai/powai" -> Home > Mumbai > Powai, using known names where we have them
function locationCrumbs(uri: string, names: (string | null | undefined)[]): [string, string][] {
  const parts = uri.split('/').filter(Boolean);
  const crumbs: [string, string][] = [['Home', '/']];
  // The country segment ("in") has no page of its own, so the trail starts at the city
  for (let i = 1; i < parts.length; i++) {
    const fallback = parts[i].replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const name = names[i - 1];
    // A stored name is used for a parent crumb only when it matches that URL segment
    const fits = name && (i === parts.length - 1 || areaSlug(name) === parts[i]);
    crumbs.push([fits ? name : fallback, `/${parts.slice(0, i + 1).join('/')}/`]);
  }
  return crumbs;
}
import { CityLanding } from '@/components/city/CityLanding';
import { CityLandingHero } from '@/components/city/CityLandingHero';
import { buildCityLandingHtml } from '@/components/city/cityLandingData';
import { MUMBAI_LANDING_HTML } from '@/components/city/mumbaiLandingHtml';
import { PUNE_LANDING_HTML } from '@/components/city/puneLandingHtml';
import { areaPath, areaSlug } from '@/lib/areaLinks';
import { areaDisplayName, propertyArea } from '@/lib/propertyAreas';
import { listingsInLocation } from '@/lib/locationListings';
import type { BackendCity, BackendProperty } from '@/lib/api';
import { APARTMENT_TYPES, apartmentTypeBucket, formatCurrency, locationTypePath, typeFromSlug, typeTitle } from '@/lib/utils';
import { BLOCKED_ROBOTS, SITE_INDEXABLE, SITE_NAME, absoluteUrl } from '@/lib/site';
import { TypeLinks } from '@/components/city/TypeLinks';
import { locationHeadings } from '@/lib/locationHeadings';
import { withSocial } from '@/lib/social';

// City pages that show a hand-designed landing instead of the database listing.
// The old listing (LocationListing + the city's database content) is untouched:
// remove a city from this list to switch it back.
// Page text comes from the design; property cards come from the backend.
const CUSTOM_CITY_LANDINGS: Record<string, { name: string; html: string }> = {
  'in/mumbai': { name: 'Mumbai', html: MUMBAI_LANDING_HTML },
  'in/pune': { name: 'Pune', html: PUNE_LANDING_HTML },
};

function ListingLoading() {
  return (
    <div className="bg-slate-50 px-4 py-14" aria-label="Loading properties">
      <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((item) => <div key={item} className="h-72 rounded-2xl bg-slate-200 animate-pulse" />)}
      </div>
    </div>
  );
}

async function CustomCityListings({ location, city, template, page, basePath, type, items }: {
  location: BackendCity;
  city: string;
  template: string;
  page: number;
  /** The location's own URL ("/in/mumbai/"); type and page are added to it */
  basePath: string;
  type: string;
  items: BackendProperty[];
}) {
  // A type page (/in/mumbai/2-bhk/) is filtered on the server, so the first paint shows only that type
  const shown = filterByType(items, type);
  if (page > Math.max(1, Math.ceil(shown.length / PER_PAGE))) notFound();
  const content = template.replace(/^\s*<section id="home"[\s\S]*?<\/section>/, '');
  const html = buildCityLandingHtml(content, city, shown.slice((page - 1) * PER_PAGE, page * PER_PAGE), page, locationTypePath(basePath, type), location.id, shown.length, true, type);
  return (
    <>
      <CityLanding html={html} guide={<CityGuide city={location} countryCode="in" stats={getCityStats(items, type)} />} />
      <CityEnquiry cityName={location.name} />
    </>
  );
}

interface LocationPageProps {
  params: Promise<{
    countryCode: string;
    slug?: string[];
  }>;
  searchParams: Promise<{ type?: string | string[] }>;
}

const filterByType = (items: BackendProperty[], type: string) =>
  type ? items.filter((p) => apartmentTypeBucket(transformBackendProperty(p)) === type) : items;

// Resolve original WordPress URIs: /{cc}/{city}/ (+ /page/N/) is a city, deeper URIs are listings.
// A trailing type segment makes a type page: /in/mumbai/2-bhk/, /in/mumbai/powai/studio/page/2/.
const resolvePath = cache(async (path: string) => {
  let parts = path.split('/').filter(Boolean).map((p) => decodeURIComponent(p).toLowerCase());
  const [countryCode, ...slug] = parts;
  let page = 1;
  if (parts.length > 2 && parts[parts.length - 2] === 'page' && /^\d+$/.test(parts[parts.length - 1])) {
    page = Number(parts[parts.length - 1]);
    parts = parts.slice(0, -2);
  }
  const type = parts.length >= 2 ? typeFromSlug(parts[parts.length - 1]) : '';
  if (type) parts = parts.slice(0, -1);
  const uri = parts.join('/');

  const city = await fetchCityByUri(uri).catch(() => null);
  if (city) return { kind: 'city' as const, countryCode, slug, city, page, uri, type };
  // Listings can live at one segment too (e.g. /1-bhk-service-apartments/ on the original site)
  if (!type && page === 1 && parts.length >= 1) {
    const property = await fetchPropertyByUri(uri).catch(() => null);
    if (property) return { kind: 'property' as const, property, uri };
  }
  // Pages built in the dashboard (/our-services/residential-property-management/delhi/), by their full address
  const fullPath = path.split('/').filter(Boolean).map((p) => decodeURIComponent(p).toLowerCase()).join('/');
  const cmsPage = await fetchPageByUri(fullPath);
  if (cmsPage && !cmsPage.is_system) return { kind: 'cms' as const, page: cmsPage };
  return { kind: 'legacy' as const, countryCode, slug, page, parts, type };
});

async function resolve(params: LocationPageProps['params']) {
  const { countryCode, slug = [] } = await params;
  return resolvePath([countryCode, ...slug].join('/'));
}

type Resolved = Awaited<ReturnType<typeof resolvePath>>;

// The listings of a city/area page, shared by the metadata and the page (fetches are cached)
// (keyed by the city object, which the cached resolvePath hands out once per request)
const loadCityItems = cache(async (city: BackendCity) => {
  const res = await fetchProperties({ city_id: city.id, limit: 1000, sort_by: 'source_order', include_children: true, revalidateSeconds: 300 });
  return listingsInLocation(res.items, city);
});

// Named neighbourhoods without a backend taxonomy page: listings found by area name under the city
const loadNamedArea = cache(async (path: string) => {
  const parts = path.split('/');
  const parent = await fetchCityByUri(parts.slice(0, 2).join('/')).catch(() => null);
  if (!parent) return null;
  const res = await fetchProperties({ uri_prefix: parts.slice(0, 2).join('/'), limit: 1000, sort_by: 'source_order', revalidateSeconds: 300 });
  const name = parts[2].replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
  const areaUrl = `/${path}/`;
  const items = res.items.filter((item) => {
    const area = propertyArea(item, parent.name);
    return area && (areaSlug(area) === parts[2] || areaPath(parts[1], area) === areaUrl);
  });
  return { parent, name, items };
});

function parentNameOf(r: Extract<Resolved, { kind: 'city' }>) {
  const isArea = r.uri.split('/').length === 3;
  const parentName = isArea
    ? r.city.parent_name || r.uri.split('/')[1].replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
    : r.city.parent_name || undefined;
  return { isArea, parentName };
}

/** Title, description, canonical and social tags for a type page such as /in/mumbai/2-bhk/. */
function typePageMetadata({ type, place, items, basePath, page }: {
  type: string;
  /** "Mumbai" or "Powai, Mumbai" */
  place: string;
  items: BackendProperty[];
  basePath: string;
  page: number;
}): Metadata {
  const label = typeTitle(type);
  const shown = filterByType(items, type);
  const { minPrice } = getCityStats(items, type);
  const n = shown.length;
  const { serviceWord } = locationHeadings({ city: place, type });
  const custom = page === 1 ? TYPE_PAGE_TITLES[locationTypePath(basePath, type).replace(/^\/+|\/+$/g, '')] : undefined;
  const title = custom || `${label} ${serviceWord} Apartments in ${place} | PAJASA${page > 1 ? ` - Page ${page}` : ''}`;
  const description = n
    ? `Book fully furnished ${label} service apartments in ${place} with PAJASA: ${n} verified option${n === 1 ? '' : 's'}${minPrice ? ` from ${formatCurrency(minPrice)}/night` : ''}. Wi-Fi, housekeeping, kitchen and GST invoices for corporate stays.`
    : `Looking for ${label} service apartments in ${place}? PAJASA arranges fully furnished corporate stays with Wi-Fi, housekeeping and GST invoices. Enquire now.`;
  const url = absoluteUrl(locationTypePath(basePath, type, page));
  const image = shown[0] ? transformBackendProperty(shown[0]).images?.[0] : undefined;
  return withSocial({
    title: { absolute: conciseTitle(title) },
    description,
    keywords: [`${label} service apartments in ${place}`, `${label} serviced apartments ${place}`, `furnished ${label} flat ${place}`, `corporate housing ${place}`],
    // An empty type page is kept out of search results but its links are still followed
    robots: !SITE_INDEXABLE
      ? BLOCKED_ROBOTS
      : n
        ? { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 }
        : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_IN',
      ...(image ? { images: [{ url: getImageUrl(image), alt: `${label} service apartment in ${place}` }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
  });
}

/** schema.org ItemList of the listings shown on a type page */
function itemListLd(items: BackendProperty[], name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((bp, i) => {
      const p = transformBackendProperty(bp);
      return { '@type': 'ListItem', position: i + 1, url: absoluteUrl(p.href || `/properties/${p.slug}/`), name: p.title };
    }),
  };
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const r = await resolve(params);
  if (r.kind === 'cms') return cmsPageMetadata(r.page);
  // Redirected to /services/ by the page below
  if (r.kind === 'legacy' && r.parts[0] === 'our-services') return {};
  if (r.kind === 'city' && r.type) {
    const { isArea, parentName } = parentNameOf(r);
    const items = await loadCityItems(r.city);
    // Area names often carry their city already ("MG Road, Bengaluru"): don't repeat it
    const hasCity = parentName && r.city.name.toLowerCase().includes(parentName.toLowerCase());
    const place = isArea && parentName && !hasCity ? `${r.city.name}, ${parentName}` : r.city.name;
    return typePageMetadata({ type: r.type, place, items, basePath: `/${r.uri}/`, page: r.page });
  }
  if (r.kind === 'city') return locationMetadata(r.city, r.uri, r.page, Math.ceil(r.city.count / PER_PAGE));
  if (r.kind === 'property') return listingMetadata(r.property);
  // A made-up area URL redirects to the real area page (see the page below)
  if (r.parts.length === 3 && await realAreaUri(r.parts)) return {};
  if (r.parts.length === 3) {
    const area = await loadNamedArea(r.parts.join('/'));
    if (area) {
      const place = `${area.name}, ${area.parent.name}`;
      if (r.type) return typePageMetadata({ type: r.type, place, items: area.items, basePath: `/${r.parts.join('/')}/`, page: r.page });
      return plainMetadata(`Service Apartments in ${place} | PAJASA${r.page > 1 ? ` - Page ${r.page}` : ''}`,
        `Fully furnished service apartments in ${place} for corporate and long stays: ${area.items.length} listing${area.items.length === 1 ? '' : 's'} with Wi-Fi, housekeeping and GST invoices. Enquire with PAJASA.`);
    }
  }
  // Country code or old URL prefix without a city page (/in/, /ae/, /kawasaki/): its listings
  if (r.parts.length === 1 && !r.type) {
    const code = r.parts[0];
    const country = LOCATIONS_DATA.find((c) => c.code === code)?.country;
    const name = country || code.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const title = country ? `Service Apartments in ${country} | PAJASA` : `${name} Service Apartment Listings | PAJASA`;
    return plainMetadata(`${title}${r.page > 1 ? ` - Page ${r.page}` : ''}`,
      `Browse PAJASA's fully furnished service apartments in ${name} for corporate housing and extended stays, with housekeeping, Wi-Fi and GST invoices.`);
  }
  return {};
}

function plainMetadata(title: string, description: string): Metadata {
  return withSocial({ title: { absolute: conciseTitle(title) }, description, openGraph: { title, description } });
}

export default async function LocationPropertiesPage({ params, searchParams }: LocationPageProps) {
  const r = await resolve(params);
  if (r.kind === 'cms') return <CmsPage page={r.page} />;
  // Old /our-services/… addresses without a dashboard page still go to the services page
  if (r.kind === 'legacy' && r.parts[0] === 'our-services') permanentRedirect('/services/');
  // Old ?type=2+BHK links move to the clean type URL (/in/mumbai/2-bhk/) for good
  const rawType = (await searchParams).type;
  const queryType = typeof rawType === 'string' && (APARTMENT_TYPES as readonly string[]).includes(rawType) ? rawType : '';
  if (queryType && r.kind !== 'property') {
    const base = r.kind === 'city' ? `/${r.uri}/` : `/${r.parts.join('/')}/`;
    permanentRedirect(locationTypePath(base, queryType, r.page));
  }

  if (r.kind === 'property') {
    // Some imported listings live under an address that is not their city's page
    // (sg/singapore/bugis/…, whose city is /sg/): breadcrumbs link the real city page.
    const cityUri = r.property.city_uri || await cityUriById(r.property.city_ids?.[0]);
    const property = cityUri ? { ...r.property, city_uri: cityUri } : r.property;
    // The URL-based trail is right only when the listing's address starts with its city page ("in/mumbai/…")
    const crumbs: [string, string][] = !cityUri || r.uri.split('/').slice(0, 2).join('/') === cityUri
      ? locationCrumbs(r.uri, [property.city_name, property.neighborhood, property.title])
      : [['Home', '/'], [property.city_name || cityUri, `/${cityUri}/`], [property.title, `/${r.uri}/`]];
    return (
      <>
        <SourceCanonical seo={property.seo} path={`/${r.uri}/`} />
        <JsonLd data={breadcrumbLd(crumbs)} />
        <PropertyDetail slug={property.slug || String(property.id)} initial={property} />
      </>
    );
  }

  const selectedType = r.type;
  const typeLabel = typeTitle(selectedType);

  if (r.kind === 'city') {
    const basePath = `/${r.city.custom_uri || r.uri}/`.replace(/\/+/g, '/');
    const items = await loadCityItems(r.city);
    if (!items.length) notFound();
    const shown = filterByType(items, selectedType);
    const { isArea, parentName } = parentNameOf(r);
    const crumbs = locationCrumbs(r.uri, isArea ? [parentName, r.city.name] : [r.city.name]);
    // A type page canonicalises to itself; Yoast: paginated archives canonicalise to themselves
    const typeCanonical = selectedType ? absoluteUrl(locationTypePath(`/${r.uri}/`, selectedType, r.page)) : undefined;
    const pagedCanonical = typeCanonical || (r.page > 1 && r.city.seo?.source_url ? `${r.city.seo.source_url}page/${r.page}/` : undefined);
    const typeSeo = selectedType ? (
      <>
        <JsonLd data={breadcrumbLd([...crumbs, [`${typeLabel} Apartments`, locationTypePath(`/${r.uri}/`, selectedType)]])} />
        <JsonLd data={itemListLd(shown.slice((r.page - 1) * PER_PAGE, r.page * PER_PAGE), `${typeLabel} Service Apartments in ${r.city.name}`)} />
      </>
    ) : <JsonLd data={breadcrumbLd(crumbs)} />;
    const typeLinks = <TypeLinks items={items} basePath={basePath} current={selectedType} place={r.city.name} />;

    const landing = CUSTOM_CITY_LANDINGS[r.uri];
    if (landing) {
      return (
        <>
          <SourceCanonical seo={selectedType ? null : r.city.seo} href={pagedCanonical} path={`/${r.uri}/`} />
          {typeSeo}
          <CityLandingHero city={landing.name} initialType={selectedType} />
          {typeLinks}
          <Suspense fallback={<ListingLoading />}>
            <CustomCityListings location={r.city} city={landing.name} template={landing.html} page={r.page} basePath={basePath} type={selectedType} items={items} />
          </Suspense>
        </>
      );
    }
    if (r.page > Math.max(1, Math.ceil(shown.length / PER_PAGE))) notFound();
    // Hero city: the page itself for /in/goa/ and /sg/; the parent city for areas and the
    // landmark pages under them (/in/mumbai/bkc/jio-garden/)
    const segs = r.uri.split('/');
    const heroCity = segs.length >= 3
      ? (await fetchCityByUri(segs.slice(0, 2).join('/')).catch(() => null))?.name || segs[1].replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      : r.city.name;
    return (
      <>
      <SourceCanonical seo={selectedType ? null : r.city.seo} href={pagedCanonical} path={`/${r.uri}/`} />
      {typeSeo}
      {/* Every city and area page gets the same hero with the search card (as Mumbai/Pune) */}
      <CityLandingHero
        city={heroCity}
        citySlug={segs[1]}
        cityUri={segs.length === 1 ? r.uri : undefined}
        countryCode={segs[0]}
        area={segs.length >= 3 ? r.city.name : undefined}
        areaHref={segs.length >= 3 ? `/${r.uri}/` : undefined}
        initialType={selectedType}
      />
      {/* Same place on every page: right under the hero, above the listings heading */}
      <TypeLinks items={items} basePath={basePath} current={selectedType} place={r.city.name} className="bg-[#FAFAF8]" />
      <LocationListing
        key={`${r.uri}:${selectedType}`}
        countryCode={r.countryCode}
        slug={r.slug}
        city={r.city}
        initialProperties={shown.map(transformBackendProperty)}
        page={r.page}
        basePath={locationTypePath(basePath, selectedType)}
        typeLabel={selectedType ? typeLabel : undefined}
        heading={locationHeadings({ city: heroCity, area: segs.length >= 3 ? areaDisplayName(r.city.name, heroCity) : undefined, type: selectedType }).h2}
        heroProvided
      >
        <CityContent city={r.city} countryCode={r.countryCode} stats={getCityStats(items, selectedType)} parentName={isArea || r.city.taxonomy === 'listing-area' ? parentName : undefined} />
      </LocationListing>
      </>
    );
  }

  // Some named neighbourhoods do not have a backend taxonomy page yet. Keep
  // their internal links useful by showing that area's listings under its URL.
  if (r.parts.length === 3) {
    // /in/pune/viman-nagar/ repeats the real area page /in/pune/vimannagar/: send it there for good
    const real = await realAreaUri(r.parts);
    if (real) permanentRedirect(locationTypePath(`/${real}/`, selectedType, r.page));
    const found = await loadNamedArea(r.parts.join('/'));
    if (found) {
      const { parent, name, items } = found;
      const areaUrl = `/${r.parts.join('/')}/`;
      const shown = filterByType(items, selectedType);
      if (!items.length || r.page > Math.max(1, Math.ceil(shown.length / PER_PAGE))) notFound();
      const area: BackendCity = {
        ...parent,
        name,
        taxonomy: 'listing-area',
        parent_name: parent.name,
        custom_uri: r.parts.join('/'),
        count: items.length,
        description: '',
        seo: null,
      };
      const crumbs = locationCrumbs(r.parts.join('/'), [parent.name, name]);
      return (
        <>
          <SourceCanonical path={locationTypePath(areaUrl, selectedType, r.page)} />
          <JsonLd data={breadcrumbLd(selectedType ? [...crumbs, [`${typeLabel} Apartments`, locationTypePath(areaUrl, selectedType)]] : crumbs)} />
          {selectedType && <JsonLd data={itemListLd(shown.slice((r.page - 1) * PER_PAGE, r.page * PER_PAGE), `${typeLabel} Service Apartments in ${name}`)} />}
          <CityLandingHero city={parent.name} citySlug={r.parts[1]} area={name} areaHref={areaUrl} countryCode={r.countryCode} initialType={selectedType} />
          <TypeLinks items={items} basePath={areaUrl} current={selectedType} place={name} className="bg-[#FAFAF8]" />
          <LocationListing
            key={`${r.parts.join('/')}:${selectedType}`}
            countryCode={r.countryCode}
            slug={r.slug}
            city={area}
            initialProperties={shown.map(transformBackendProperty)}
            page={r.page}
            basePath={locationTypePath(areaUrl, selectedType)}
            typeLabel={selectedType ? typeLabel : undefined}
            heading={locationHeadings({ city: parent.name, area: areaDisplayName(name, parent.name), type: selectedType }).h2}
            heroProvided
          >
            <CityContent city={area} countryCode={r.countryCode} stats={getCityStats(items, selectedType)} parentName={parent.name} guideOnly />
          </LocationListing>
        </>
      );
    }
  }

  // Country code without its own city page (e.g. /in/): all migrated listings under that prefix
  if (r.parts.length === 1 && !selectedType) {
    const res = await fetchProperties({ uri_prefix: r.parts[0], limit: 1000, sort_by: 'source_order', revalidateSeconds: 300 }).catch(() => null);
    if (res && res.total > 0) {
      const country = LOCATIONS_DATA.find((c) => c.code === r.parts[0].toLowerCase());
      // An old WordPress URL prefix (/pune/, /kawasaki/) is not a page of its own: when all its
      // listings belong to one city, send visitors and crawlers to that city's real page
      if (!country) {
        const cityIds = new Set(res.items.map((p) => p.city_id).filter(Boolean));
        const cityUri = cityIds.size === 1 ? await cityUriById([...cityIds][0]) : null;
        if (cityUri && cityUri !== r.parts[0].toLowerCase()) permanentRedirect(`/${cityUri}/`);
      }
      if (r.page > Math.ceil(res.total / PER_PAGE)) notFound();
      return (
        <>
        <SourceCanonical path={`/${r.parts[0]}/`} />
        <LocationListing
          countryCode={r.countryCode}
          slug={[]}
          initialProperties={res.items.map(transformBackendProperty)}
          page={r.page}
        >
          {country && r.page === 1 && <CountryGuide country={country} items={res.items} />}
        </LocationListing>
        </>
      );
    }
  }

  notFound();
}
