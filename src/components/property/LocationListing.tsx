'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { PropertyCard } from '@/components/property/PropertyCard';
import { Property } from '@/types';
import { BookingModal } from '@/components/ui/BookingModal';
import { Building2, MapPin, Search } from 'lucide-react';
import { fetchProperties, transformBackendProperty, BackendCity } from '@/lib/api';
import { APARTMENT_TYPES, apartmentTypeBucket } from '@/lib/utils';
import { PER_PAGE, Pagination } from '@/components/property/CityContent';
import { areaDisplayName } from '@/lib/propertyAreas';

interface LocationListingProps {
  countryCode: string;
  slug: string[];
  // Migrated city: listings are server-loaded in original order
  city?: BackendCity | null;
  initialProperties?: Property[];
  page?: number;
  initialType?: string;
  children?: React.ReactNode;
  heroProvided?: boolean;
  /** Pagination base, e.g. "/in/mumbai/powai/2-bhk/" on a type page (default: the location URL) */
  basePath?: string;
  /** Apartment type the listings are already filtered to ("2 BHK"), shown in the headings */
  typeLabel?: string;
  /** Links to the location's apartment-type pages, shown above the grid */
  typeNav?: React.ReactNode;
}

export function LocationListing({ countryCode: rawCountryCode, slug, city, initialProperties, page = 1, initialType = '', children, heroProvided = false, basePath, typeLabel, typeNav }: LocationListingProps) {
  const countryCode = rawCountryCode?.toLowerCase() || 'in';
  const slugArray = slug || [];

  const [properties, setProperties] = useState<Property[]>(initialProperties || []);
  const [isLoading, setIsLoading] = useState(true);

  // Determine location query name based on slug or countryCode
  const locationName = useMemo(() => {
    if (city) return city.parent_name ? areaDisplayName(city.name, city.parent_name) : city.name;
    if (slugArray.length > 1) {
      // e.g. /in/mumbai/powai -> Powai
      const rawLocality = slugArray[1].replace(/-/g, ' ');
      return rawLocality.charAt(0).toUpperCase() + rawLocality.slice(1);
    } else if (slugArray.length === 1) {
      // e.g. /in/mumbai -> Mumbai
      const rawCity = slugArray[0].replace(/-/g, ' ');
      if (rawCity === 'new delhi') return 'New Delhi';
      return rawCity.charAt(0).toUpperCase() + rawCity.slice(1);
    } else {
      // e.g. /sg/ or /ae/
      if (countryCode === 'sg') return 'Singapore';
      if (countryCode === 'ae') return 'Dubai';
      if (countryCode === 'uk') return 'London';
      if (countryCode === 'us') return 'New York';
      return 'India';
    }
  }, [city, countryCode, slugArray]);

  // City pages filter by area (locality) within the city; other pages by city.
  const defaultArea = city || slugArray.length === 0 ? '' : locationName;
  const [selectedArea, setSelectedArea] = useState(defaultArea);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(APARTMENT_TYPES.some((type) => type === initialType) ? [initialType] : []);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        setIsLoading(true);
        const propsRes = initialProperties ? null : await fetchProperties({ limit: 100 });
        if (isMounted && propsRes) setProperties(propsRes.items.map(transformBackendProperty));
      } catch {
        // Fallback gracefully
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [initialProperties]);

  // Area of a listing within the city. Listings without a neighbourhood fall back to
  // their address ("Behind SM Shetty school, Powai, Mumbai"): use its last part before the city.
  const areaOf = useCallback((p: Property) => {
    const skip = new Set([city?.name.toLowerCase(), city?.parent_name?.toLowerCase(), 'india', 'maharashtra']);
    const parts = (p.locality || '').split(',').map((x) => x.trim()).filter((x) => x && !skip.has(x.toLowerCase()) && !/^\d+$/.test(x));
    const area = parts[parts.length - 1] ?? '';
    return area.length <= 30 ? area : '';
  }, [city]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (city) {
        // Migrated city: listings are already scoped server-side; narrow to one area
        if (selectedArea && areaOf(property).toLowerCase() !== selectedArea.toLowerCase()) return false;
      } else if (selectedArea) {
        const query = selectedArea.toLowerCase();
        const matchesCity = property.city.toLowerCase().includes(query);
        const matchesLocality = property.locality.toLowerCase().includes(query);
        if (!matchesCity && !matchesLocality) return false;
      }
      if (selectedTypes.length > 0 && !selectedTypes.includes(apartmentTypeBucket(property))) return false;
      return true;
    });
  }, [properties, city, selectedArea, selectedTypes, areaOf]);

  // Pagination applies to server-loaded (migrated) listings only (WP Rentals: 9 listings per page)
  const isFiltered = selectedArea !== defaultArea || selectedTypes.length > 0;
  const currentPage = isFiltered ? 1 : page;
  const paginated = Boolean(initialProperties);
  const visibleProperties = paginated && !isFiltered
    ? filteredProperties.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)
    : filteredProperties;

  const handleReset = () => {
    setSelectedArea('');
    setSelectedTypes([]);
  };

  const handleBookNow = (prop: Property) => {
    setSelectedProperty(prop);
    setBookingModalOpen(true);
  };

  return (
    <div className={`${heroProvided ? 'pt-12' : 'pt-36'} ${city ? '' : 'pb-20'} bg-[#FAFAF8] text-[#3F3F3F] min-h-screen`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner */}
        {!heroProvided && (city ? (
          <div className="mb-8 rounded-2xl bg-[#F5F1E8] px-6 py-10 sm:px-10 sm:py-14">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#29264E] tracking-tight">
              {typeLabel ? `${typeLabel} Service Apartments in ${locationName}` : `Luxury Service Apartments in ${locationName}`}
            </h1>
          </div>
        ) : (
        <div className="mb-8 space-y-2 rounded-2xl bg-[#F5F1E8] px-6 py-10 sm:px-10 sm:py-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/60 border border-[#29264E]/10 text-[#F59A16] text-xs font-extrabold uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-[#F59A16]" />
            <span>PAJASA Location Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#29264E] tracking-tight">
            Service Apartments in <span className="text-[#F59A16] capitalize">{locationName}</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#3F3F3F] max-w-2xl font-normal">
            Explore verified corporate housing and executive stays in {locationName}. Fully furnished residences with 24/7 caretaker, high-speed Wi-Fi, and GST tax credit invoices.
          </p>
        </div>
        ))}

        {/* Layout: full-width grid, matching the city landing pages (no filter sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Properties Grid */}
          <div className="lg:col-span-12 space-y-6">
            {/* Top bar: area/city pages use the same heading + count badge as the city landing pages */}
            {city ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F]">
                  {typeLabel ? `${typeLabel} Service Apartments in ${locationName}` : `Luxury Service Apartments in ${locationName}`}
                </h2>
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#F59A16] border border-[#F59A16] text-xs font-bold text-[#1f1f1f] shadow-2xs self-start sm:self-auto">
                  Showing {filteredProperties.length} {filteredProperties.length === 1 ? 'Property' : 'Properties'}
                </span>
              </div>
            ) : (
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-[#E8E8E8] text-xs font-semibold text-[#3F3F3F] shadow-xs">
              <span>
                Showing <strong className="text-[#F59A16]">{filteredProperties.length}</strong> available executive stays in <strong className="capitalize">{locationName}</strong>
              </span>

              <Link
                href="/properties"
                className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F59A16] font-bold hover:bg-orange-100 transition-colors"
              >
                View All Cities
              </Link>
            </div>
            )}

            {typeNav}

            {filteredProperties.length === 0 ? (
              <div className="p-12 text-center bg-white border border-[#E8E8E8] rounded-2xl space-y-4 shadow-xs">
                <Search className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-extrabold text-[#3F3F3F]">Serviced Residences in {locationName}</h3>
                <p className="text-xs text-[#666666] max-w-sm mx-auto">
                  Our corporate travel desk coordinates instant custom housing solutions in {locationName}. Contact us for direct inquiries and corporate agreements.
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleReset}
                    className="px-4 py-2.5 rounded-xl bg-[#F59A16] hover:bg-[#e08a0b] text-[#3F3F3F] font-extrabold text-xs shadow-xs cursor-pointer"
                  >
                    Browse All Serviced Stays
                  </button>
                  <Link
                    href="/contact"
                    className="px-4 py-2.5 rounded-xl bg-slate-100 border border-[#E8E8E8] hover:bg-slate-200 text-[#3F3F3F] font-extrabold text-xs shadow-xs"
                  >
                    Contact Concierge Desk
                  </Link>
                </div>
              </div>
            ) : (
              <div className={`grid grid-cols-1 ${city ? 'md:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-3'} gap-6`} itemScope itemType="http://schema.org/ItemList">
                {visibleProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onBookNow={city ? undefined : handleBookNow}
                  />
                ))}
              </div>
            )}

            {paginated && !isFiltered && filteredProperties.length > PER_PAGE && (
              <Pagination
                basePath={basePath || `/${city ? city.custom_uri : countryCode}/`}
                page={isFiltered ? 1 : page}
                totalPages={Math.ceil(filteredProperties.length / PER_PAGE)}
              />
            )}
          </div>
        </div>
      </div>

      {children}

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        selectedProperty={selectedProperty}
      />
    </div>
  );
}
