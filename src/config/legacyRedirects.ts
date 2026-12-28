import { locationTypePath } from '../lib/utils';
// 301 redirects for original WordPress URLs that have no page on the new site.
// Each goes to the closest page that exists, so search rankings and old links carry over.
// Every old URL not listed here already has the same address on the new site.

type Redirect = { source: string; destination: string; permanent: true };
const to = (source: string, destination: string): Redirect => ({ source, destination, permanent: true });

// "1/2/3 BHK serviced apartments in <city>" pages -> that city filtered to the apartment type
const BHK_CITY_PAGES: [path: string, city: string, type: string][] = [
  ['/in/bengaluru/1-bhk-serviced-apartments-in-bangalore', 'bengaluru', '1 BHK'],
  ['/in/bengaluru/2-bhk-serviced-apartments-in-bangalore', 'bengaluru', '2 BHK'],
  ['/in/bengaluru/3-bhk-serviced-apartments-in-bangalore', 'bengaluru', '3 BHK'],
  ['/in/chennai/1-bhk-serviced-apartments-in-chennai', 'chennai', '1 BHK'],
  ['/in/chennai/2-bhk-serviced-apartments-in-chennai', 'chennai', '2 BHK'],
  ['/in/chennai/3-bhk-serviced-apartments-in-chennai', 'chennai', '3 BHK'],
  ['/in/gurugram/1-bhk-serviced-apartments-in-gurugram', 'gurugram', '1 BHK'],
  ['/in/gurugram/2-bhk-serviced-apartments-in-gurugram', 'gurugram', '2 BHK'],
  ['/in/gurugram/3-bhk-serviced-apartments-in-gurugram', 'gurugram', '3 BHK'],
  ['/in/hyderabad/1-bhk-serviced-apartments-in-hyderabad', 'hyderabad', '1 BHK'],
  ['/in/hyderabad/2-bhk-serviced-apartments-in-hyderabad', 'hyderabad', '2 BHK'],
  ['/in/hyderabad/3-bhk-service-apartments-in-hyderabad', 'hyderabad', '3 BHK'],
  ['/in/mumbai/1-bhk-serviced-apartments-in-mumbai', 'mumbai', '1 BHK'],
  ['/in/mumbai/2-bhk-serviced-apartments-in-mumbai', 'mumbai', '2 BHK'],
  ['/in/mumbai/3-bhk-serviced-apartments-in-mumbai', 'mumbai', '3 BHK'],
  ['/in/new-delhi/1-bhk-service-apartments-in-delhi', 'new-delhi', '1 BHK'],
  ['/in/new-delhi/2-bhk-serviced-apartments-in-delhi', 'new-delhi', '2 BHK'],
  ['/in/new-delhi/3-bhk-serviced-apartments-in-delhi', 'new-delhi', '3 BHK'],
  ['/in/noida/1-bhk-serviced-apartments-in-noida', 'noida', '1 BHK'],
  ['/in/noida/2-bhk-serviced-apartments-in-noida', 'noida', '2 BHK'],
  ['/in/noida/3-bhk-serviced-apartments-in-noida', 'noida', '3 BHK'],
  ['/in/pune/1-bhk-serviced-apartments-in-pune', 'pune', '1 BHK'],
  ['/in/pune/2-bhk-serviced-apartments-in-pune', 'pune', '2 BHK'],
  ['/in/pune/3-bhk-serviced-apartments-in-pune', 'pune', '3 BHK'],
];

// WordPress theme account/booking screens: no public page, send visitors home
const WP_SYSTEM_PAGES = [
  'add-new-listing', 'add-new-property', 'advanced-search', 'all-in-one-calendar', 'dashboard', 'dashboard-2',
  'edit-listing', 'favorite-listings', 'ical', 'inbox', 'invoices', 'login', 'main-homepage', 'my-bookings',
  'my-profile', 'my-reservations', 'my-reviews', 'my-reviews-2', 'my-subscription', 'paypal-processor',
  'profile', 'register', 'stripe-processor', 'subscription', 'our-presence',
  'pajasa-video-editing-workshop-for-hpmf', 'video-editing-workshop-by-pajasa',
];

// Apartment-type URL segments that are not a type page -> the type page they mean.
// "1 BK" / "2 BK" were WordPress listing categories (their listings are titled 1/2 BHK);
// "1bhk" is the same address without the dash. Works for city and area pages:
// /in/mumbai/1-bk/ -> /in/mumbai/1-bhk/, /in/mumbai/powai/2bhk/ -> /in/mumbai/powai/2-bhk/
const TYPE_ALIASES: [alias: string, typeSlug: string][] = [
  ['1-bk', '1-bhk'], ['2-bk', '2-bhk'],
  ['1bhk', '1-bhk'], ['2bhk', '2-bhk'], ['3bhk', '3-bhk'], ['4bhk', '4-bhk'], ['1rk', '1-rk'],
];

export const LEGACY_REDIRECTS: Redirect[] = [
  ...TYPE_ALIASES.map(([alias, slug]) => to(`/:place+/${alias}`, `/:place+/${slug}/`)),

  // The /properties directory page was removed
  to('/properties', '/'),

  // Blog archives (category, tag and the old /blogs/ path) -> the blog
  to('/category/:slug*', '/blog/'),
  to('/tag/:slug*', '/blog/'),
  to('/blogs/:slug*', '/blog/'),
  // Posts that were published as pages on the old site, now on the blog
  to('/places-to-visit-in-istanbul', '/blog/places-to-visit-in-istanbul/'),
  to('/shopping-centres-in-auckland', '/blog/shopping-centres-in-auckland/'),
  to('/top-10-investment-options-in-india', '/blog/top-10-investment-options-in-india/'),

  // Company pages
  // /our-services/… is not redirected here: pages built in the dashboard can live there.
  // Addresses without such a page are sent to /services/ by src/app/[countryCode]/[[...slug]]/page.tsx
  to('/why-us', '/about-us/'),
  to('/give-us-feedback', '/contact/'),
  to('/privacy', '/terms-and-conditions/'),
  to('/privacy-policy', '/terms-and-conditions/'),
  ...WP_SYSTEM_PAGES.map((slug) => to(`/${slug}`, '/')),

  // City pages under old or duplicate addresses
  to('/in/bangalore', '/in/bengaluru/'),
  to('/service-apartments-mumbai', '/in/mumbai/'),
  to('/in/service-apartments-near-me', '/'),
  to('/in/jp/mumbai', '/in/mumbai/'),
  to('/in/jp/gurgaon', '/in/gurugram/'),
  to('/jp/hyderabad', '/in/hyderabad/'),
  ...BHK_CITY_PAGES.map(([path, city, type]) => to(path, locationTypePath(`/in/${city}/`, type))),

  // Mumbai landing pages -> the matching city or area page
  to('/in/mumbai/corporate-serviced-apartments-in-mumbai', '/in/mumbai/'),
  to('/in/mumbai/executive-apartments-in-mumbai', '/in/mumbai/'),
  to('/in/mumbai/short-term-apartments-in-mumbai', '/in/mumbai/'),
  to('/in/mumbai/service-apartments-in-mumbai-near-airport', '/in/mumbai/andheri-east/'),
  to('/in/mumbai/rental-service-apartments-in-worli', '/in/mumbai/worli/'),
  to('/in/mumbai/lower-parel/peninsula-business-park', '/in/mumbai/lower-parel/'),
  to('/in/mumbai/powai/raheja-vistas', '/in/mumbai/powai/'),
  to('/in/mumbai/powai/supreme-business-park', '/in/mumbai/powai/'),
  to('/in/navi-mumbai/millennium-business-park', '/in/navi-mumbai/'),
  to('/in/new-delhi/dwarka/iicc', '/in/new-delhi/dwarka/'),

  // Listings that were removed -> their area page
  to('/in/goa/benaulim-beach/2-bhk-service-apartments-in-benaulim-beach', '/in/goa/'),
  to('/in/goa/colva-beach/3-bhk-service-apartments-in-colva-goa', '/in/goa/'),
  to('/in/goa/majorda-beach/1-bhk-service-apartments-in-majorda-beach-goa', '/in/goa/'),
  to('/in/pune/baner/3-bhk-serviced-apartment-in-baner-pune-2', '/in/pune/baner/'),
  to('/bangalore/hsr-layout/:listing', '/in/bengaluru/hsr-layout/'),
  to('/bangalore/koramangala/:listing', '/in/bengaluru/koramangala/'),
  to('/bangalore/whitefield/:listing', '/in/bengaluru/whitefield/'),
];
