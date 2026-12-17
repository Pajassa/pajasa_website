import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { LocationListing } from '@/components/property/LocationListing';
import { PropertyDetail } from '@/components/property/PropertyDetail';
import { CityContent, CityEnquiry, CityGuide, getCityStats, PER_PAGE } from '@/components/property/CityContent';
import { fetchCityByUri, fetchProperties, fetchPropertyByUri, transformBackendProperty } from '@/lib/api';
import { JsonLd, SourceCanonical, breadcrumbLd, sourceMetadata } from '@/lib/seo';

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
import { propertyArea } from '@/lib/propertyAreas';
import { listingsInLocation } from '@/lib/locationListings';
import type { BackendCity } from '@/lib/api';
import { APARTMENT_TYPES, apartmentTypeBucket } from '@/lib/utils';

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

async function CustomCityListings({ location, city, template, page, basePath, type }: {
  location: BackendCity;
  city: string;
  template: string;
  page: number;
  basePath: string;
  type: string;
}) {
  const res = await fetchProperties({ city_id: location.id, limit: 1000, sort_by: 'source_order', include_children: true, revalidateSeconds: 300 });
  const items = listingsInLocation(res.items, location);
  if (!items.length) notFound();
  // ?type= filters on the server, so the first paint already shows only that type
  const shown = type ? items.filter((p) => apartmentTypeBucket(transformBackendProperty(p)) === type) : items;
  if (page > Math.max(1, Math.ceil(shown.length / PER_PAGE))) notFound();
  const content = template.replace(/^\s*<section id="home"[\s\S]*?<\/section>/, '');
  const html = buildCityLandingHtml(content, city, shown.slice((page - 1) * PER_PAGE, page * PER_PAGE), page, basePath, location.id, shown.length, true, type);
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

// Resolve original WordPress URIs: /{cc}/{city}/ (+ /page/N/) is a city, deeper URIs are listings.
async function resolve(params: LocationPageProps['params']) {
  const { countryCode, slug = [] } = await params;
  let parts = [countryCode, ...slug].map((p) => decodeURIComponent(p).toLowerCase());
  let page = 1;
  if (parts.length > 2 && parts[parts.length - 2] === 'page' && /^\d+$/.test(parts[parts.length - 1])) {
    page = Number(parts[parts.length - 1]);
    parts = parts.slice(0, -2);
  }
  const uri = parts.join('/');

  const city = await fetchCityByUri(uri).catch(() => null);
  if (city) return { kind: 'city' as const, countryCode, slug, city, page, uri };
  // Listings can live at one segment too (e.g. /1-bhk-service-apartments/ on the original site)
  if (page === 1 && parts.length >= 1) {
    const property = await fetchPropertyByUri(uri).catch(() => null);
    if (property) return { kind: 'property' as const, property, uri };
  }
  return { kind: 'legacy' as const, countryCode, slug, page, parts };
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const r = await resolve(params);
  if (r.kind === 'city' && r.city.seo) {
    return sourceMetadata(r.city.seo, { kind: 'term', name: r.city.name, page: r.page, totalPages: Math.ceil(r.city.count / PER_PAGE) });
  }
  if (r.kind === 'property' && r.property.seo) return sourceMetadata(r.property.seo, { kind: 'post', name: r.property.title });
  return {};
}

export default async function LocationPropertiesPage({ params, searchParams }: LocationPageProps) {
  const r = await resolve(params);
  const rawType = (await searchParams).type;
  // Only known apartment types filter the page; anything else is ignored.
  const selectedType = typeof rawType === 'string' && (APARTMENT_TYPES as readonly string[]).includes(rawType) ? rawType : '';

  if (r.kind === 'property') {
    return (
      <>
        <SourceCanonical seo={r.property.seo} path={`/${r.uri}/`} />
        <JsonLd data={breadcrumbLd(locationCrumbs(r.uri, [r.property.city_name, r.property.neighborhood, r.property.title]))} />
        <PropertyDetail slug={r.property.slug || String(r.property.id)} initial={r.property} />
      </>
    );
  }

  if (r.kind === 'city') {
    const landing = CUSTOM_CITY_LANDINGS[r.uri];
    if (landing) {
      // Yoast: paginated archives canonicalise to themselves
      const landingCanonical = r.page > 1 && r.city.seo?.source_url ? `${r.city.seo.source_url}page/${r.page}/` : undefined;
      const basePath = `/${r.city.custom_uri || r.uri}/`.replace(/\/+/g, '/');
      return (
        <>
          <SourceCanonical seo={r.city.seo} href={landingCanonical} path={`/${r.uri}/`} />
          <JsonLd data={breadcrumbLd(locationCrumbs(r.uri, [r.city.name]))} />
          <CityLandingHero city={landing.name} initialType={selectedType} />
          <Suspense fallback={<ListingLoading />}>
            <CustomCityListings location={r.city} city={landing.name} template={landing.html} page={r.page} basePath={basePath} type={selectedType} />
          </Suspense>
        </>
      );
    }
    const res = await fetchProperties({ city_id: r.city.id, limit: 1000, sort_by: 'source_order', include_children: true, revalidateSeconds: 300 });
    const items = listingsInLocation(res.items, r.city);
    const properties = items.map(transformBackendProperty);
    if (!properties.length) notFound();
    if (r.page > Math.max(1, Math.ceil(properties.length / PER_PAGE))) notFound();
    // Yoast: paginated archives canonicalise to themselves
    const pagedCanonical = r.page > 1 && r.city.seo?.source_url ? `${r.city.seo.source_url}page/${r.page}/` : undefined;
    const isArea = r.uri.split('/').length === 3;
    const parentName = isArea
      ? r.city.parent_name || r.uri.split('/')[1].replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
      : r.city.parent_name || undefined;
    return (
      <>
      <SourceCanonical seo={r.city.seo} href={pagedCanonical} path={`/${r.uri}/`} />
      <JsonLd data={breadcrumbLd(locationCrumbs(r.uri, isArea ? [parentName, r.city.name] : [r.city.name]))} />
      {isArea && parentName && <CityLandingHero city={parentName} citySlug={r.uri.split('/')[1]} area={r.city.name} areaHref={`/${r.uri}/`} countryCode={r.countryCode} initialType={selectedType} />}
      <LocationListing
        key={`${r.uri}:${selectedType}`}
        countryCode={r.countryCode}
        slug={r.slug}
        city={r.city}
        initialProperties={properties}
        page={r.page}
        initialType={selectedType}
        heroProvided={isArea}
      >
        <CityContent city={r.city} countryCode={r.countryCode} stats={getCityStats(items, selectedType)} parentName={isArea || r.city.taxonomy === 'listing-area' ? parentName : undefined} />
      </LocationListing>
      </>
    );
  }

  // Some named neighbourhoods do not have a backend taxonomy page yet. Keep
  // their internal links useful by showing that area's listings under its URL.
  if (r.parts.length === 3) {
    const parent = await fetchCityByUri(r.parts.slice(0, 2).join('/')).catch(() => null);
    if (parent) {
      const res = await fetchProperties({ uri_prefix: r.parts.slice(0, 2).join('/'), limit: 1000, sort_by: 'source_order', revalidateSeconds: 300 });
      const name = r.parts[2].replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
      const areaUrl = `/${r.parts.join('/')}/`;
      const items = res.items.filter((item) => {
        const area = propertyArea(item, parent.name);
        return area && (areaSlug(area) === r.parts[2] || areaPath(r.parts[1], area) === areaUrl);
      });
      if (!items.length || r.page > Math.max(1, Math.ceil(items.length / PER_PAGE))) notFound();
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
      return (
        <>
          <SourceCanonical path={areaUrl} />
          <JsonLd data={breadcrumbLd(locationCrumbs(r.parts.join('/'), [parent.name, name]))} />
          <CityLandingHero city={parent.name} citySlug={r.parts[1]} area={name} areaHref={`/${r.parts.join('/')}/`} countryCode={r.countryCode} initialType={selectedType} />
          <LocationListing
            key={`${r.parts.join('/')}:${selectedType}`}
            countryCode={r.countryCode}
            slug={r.slug}
            city={area}
            initialProperties={items.map(transformBackendProperty)}
            page={r.page}
            initialType={selectedType}
            heroProvided
          >
            <CityContent city={area} countryCode={r.countryCode} stats={getCityStats(items, selectedType)} parentName={parent.name} guideOnly />
          </LocationListing>
        </>
      );
    }
  }

  // Country code without its own city page (e.g. /in/): all migrated listings under that prefix
  if (r.parts.length === 1) {
    const res = await fetchProperties({ uri_prefix: r.parts[0], limit: 1000, sort_by: 'source_order', revalidateSeconds: 300 }).catch(() => null);
    if (res && res.total > 0) {
      if (r.page > Math.ceil(res.total / PER_PAGE)) notFound();
      return (
        <>
        <SourceCanonical path={`/${r.parts[0]}/`} />
        <LocationListing
          countryCode={r.countryCode}
          slug={[]}
          initialProperties={res.items.map(transformBackendProperty)}
          page={r.page}
        />
        </>
      );
    }
  }

  notFound();
}
