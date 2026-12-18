'use client';

import React, { useEffect, useId, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { BedDouble, Building2, Check, Loader2, MapPin, Search, X } from 'lucide-react';
import type { BackendCity } from '@/lib/api';
import { locationTypePath } from '@/lib/utils';
import { areaPath, areaSlug } from '@/lib/areaLinks';
import { areaDisplayName } from '@/lib/propertyAreas';

type Option = { value: string; label: string; keywords?: string[] };

export function SearchableDropdown({
  label,
  placeholder,
  searchPlaceholder,
  value,
  options,
  onChange,
  disabled,
  loading,
  onFocus,
}: {
  label: string;
  placeholder: string;
  searchPlaceholder: string;
  value: string;
  options: Option[];
  onChange: (v: string) => void;
  disabled?: boolean;
  loading?: boolean;
  onFocus?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const listId = useId();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const selected = options.find((o) => o.value === value);
  const q = query.trim().toLowerCase();
  // Names must start with the typed text. Related keywords (e.g. "powai" for
  // Chandivali) only kick in after 3+ letters and are listed after direct matches.
  const nameMatches = q ? options.filter((o) => o.label.toLowerCase().startsWith(q)) : [];
  const keywordMatches = q.length >= 3
    ? options.filter((o) =>
        !nameMatches.includes(o) &&
        o.keywords?.some((keyword) => keyword.toLowerCase().startsWith(q))
      )
    : [];
  const list = [...nameMatches, ...keywordMatches];
  const showSuggestions = open && q.length > 0;

  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
    setQuery('');
  };

  return (
    <div ref={ref} className="relative flex-1">
      <div
        className={`searchable-location-field w-full flex items-center gap-3 px-4 py-2.5 sm:py-3 rounded-xl border border-[#E0E0E0] bg-white ${
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-text'
        }`}
      >
        <input
          type="text"
          role="combobox"
          aria-label={label}
          aria-expanded={showSuggestions}
          aria-autocomplete="list"
          aria-controls={listId}
          aria-activedescendant={showSuggestions && list[activeIndex] ? `${listId}-${activeIndex}` : undefined}
          autoComplete="off"
          disabled={disabled}
          value={open ? query : selected ? selected.label : ''}
          placeholder={open ? searchPlaceholder : placeholder}
          onFocus={() => { setOpen(true); onFocus?.(); }}
          onClick={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              setQuery('');
            } else if (e.key === 'ArrowDown' && showSuggestions) {
              e.preventDefault();
              setActiveIndex((i) => Math.min(i + 1, list.length - 1));
            } else if (e.key === 'ArrowUp' && showSuggestions) {
              e.preventDefault();
              setActiveIndex((i) => Math.max(i - 1, 0));
            } else if (e.key === 'Enter' && showSuggestions) {
              e.preventDefault();
              if (list[activeIndex]) pick(list[activeIndex].value);
            }
          }}
          className="searchable-location-input flex-1 min-w-0 bg-transparent outline-none text-sm font-medium text-[#3F3F3F] placeholder:text-[#666666] disabled:cursor-not-allowed"
        />
        {value && !open ? (
          <button
            type="button"
            aria-label={`Clear ${label}`}
            onClick={() => pick('')}
            className="shrink-0 text-[#666666] hover:text-[#3F3F3F] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <Search aria-hidden="true" className="w-4 h-4 shrink-0 text-[#666666]" />
        )}
      </div>

      {showSuggestions && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-50 max-h-72 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl bg-white border border-[#E8E8E8] shadow-xl py-2"
        >
          {list.length === 0 && (
            <li className="px-4 py-2.5 text-sm text-[#666666]">{loading ? 'Loading areas…' : 'No matches'}</li>
          )}
          {list.map((o, index) => {
            const active = o.value === value;
            return (
              <li key={o.value || '__all'}>
                <button
                  type="button"
                  role="option"
                  id={`${listId}-${index}`}
                  aria-selected={active}
                  onClick={() => pick(o.value)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-orange-50 text-[#F59A16] font-bold'
                      : 'text-[#3F3F3F] font-medium hover:bg-orange-50 hover:text-[#F59A16]'
                  }`}
                >
                  {o.label}
                  {active && <Check className="w-4 h-4" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const APT_TYPES = ['1 BHK', '2 BHK', '3 BHK', 'Studio'];

const RELATED_AREA_SEARCHES: Record<string, Record<string, string[]>> = {
  'in/mumbai': {
    'hiranandani gardens': ['powai'],
    'hiranandani hospital': ['powai'],
    chandivali: ['powai'],
  },
};

function FieldLabel({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-1.5 sm:mb-2 text-xs sm:text-sm font-bold text-[#3F3F3F]">
      <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" strokeWidth={1.75} />
      {children}
    </div>
  );
}

/**
 * Hero search: City, Area, Apartment Type, Search.
 * On a city page pass `city` (pre-selected) plus that page's real `areas`.
 */
export function SearchCard({
  city = '',
  areas,
  initialArea = '',
  initialAreaHref,
  cityLabel,
  countryCode = 'in',
  showApartmentType = true,
  areaLabel = 'Area',
  initialType = '',
  cityUri: cityUriProp,
}: {
  /** Full city URI when it is not "country/city" (e.g. "sg" for Singapore) */
  cityUri?: string;
  city?: string;
  areas?: string[];
  initialArea?: string;
  initialAreaHref?: string;
  cityLabel?: string;
  countryCode?: string;
  showApartmentType?: boolean;
  areaLabel?: string;
  initialType?: string;
}) {
  const router = useRouter();
  const initialCityUri = cityUriProp || (city ? `${countryCode}/${city}` : '');
  const [cityUri, setCityUri] = useState(initialCityUri);
  const [location, setLocation] = useState(initialArea);
  const [aptType, setAptType] = useState(initialType);
  const [availableCities, setAvailableCities] = useState<BackendCity[]>([]);
  // Server-rendered listing pages can take a moment; show progress so one click is enough.
  const [isSearching, startSearch] = useTransition();

  useEffect(() => {
    let cancelled = false;
    fetch('/api/location-data?view=cities')
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load cities');
        return response.json() as Promise<{ items: BackendCity[] }>;
      })
      .then((result) => { if (!cancelled) setAvailableCities(result.items); })
      .catch(() => { if (!cancelled) setAvailableCities([]); });
    return () => { cancelled = true; };
  }, []);

  const citiesByUri = new Map<string, BackendCity>();
  for (const item of availableCities) {
    if (item.taxonomy !== 'listing-city') continue;
    const uri = item.custom_uri?.replace(/^\/+|\/+$/g, '');
    if (uri && /^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/i.test(uri) && !citiesByUri.has(uri)) {
      citiesByUri.set(uri, item);
    }
  }
  const cityOptions = Array.from(citiesByUri, ([value, item]) => ({ value, label: item.name }));
  if (initialCityUri && cityLabel && !citiesByUri.has(initialCityUri)) {
    cityOptions.unshift({ value: initialCityUri, label: cityLabel });
  }

  // Areas taken from the city's listings too, so neighbourhoods without their own
  // area term (e.g. many Pune areas) still appear in the Area dropdown.
  const [listingAreas, setListingAreas] = useState<{ cityUri: string; areas: string[] }>({ cityUri: '', areas: [] });
  useEffect(() => {
    const [cc, slug] = cityUri.split('/');
    if (!cc || !slug) return;
    let cancelled = false;
    fetch(`/api/location-data?view=areas&country=${encodeURIComponent(cc)}&city=${encodeURIComponent(slug)}`)
      .then((response) => (response.ok ? response.json() as Promise<{ areas: string[] }> : { areas: [] }))
      .then((result) => { if (!cancelled) setListingAreas({ cityUri, areas: result.areas || [] }); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [cityUri]);

  const selectedCity = citiesByUri.get(cityUri);
  const [cityCountryCode, citySlug] = cityUri.split('/');
  const isInitialCity = Boolean(initialCityUri) && cityUri === initialCityUri;
  const termAreas = availableCities
    .filter((item) => cityUri && item.taxonomy === 'listing-area' && (
      (selectedCity && item.parent_id === selectedCity.id) ||
      item.custom_uri?.startsWith(`${cityUri}/`)
    ))
    .map((item) => areaDisplayName(item.name, selectedCity?.name || ''));
  // One entry per area, ignoring case ("Pimpri chinchwad" / "Pimpri Chinchwad")
  const localities = [...new Map([
    ...termAreas,
    ...(isInitialCity ? areas || [] : []),
    ...(listingAreas.cityUri === cityUri ? listingAreas.areas : []),
    ...(isInitialCity && initialArea ? [initialArea] : []),
  ].reverse().map((name) => [name.toLowerCase(), name] as const)).values()].sort((a, b) => a.localeCompare(b));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSearching) return;
    if (!cityUri) return startSearch(() => router.push('/properties'));
    const target = location
      ? (isInitialCity && location === initialArea && initialAreaHref)
        || (cityCountryCode === 'in' && citySlug ? areaPath(citySlug, location) : `/${cityUri}/${areaSlug(location)}/`)
      : `/${cityUri}/`;
    startSearch(() => router.push(locationTypePath(target, aptType)));
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl text-[#3F3F3F] space-y-3 sm:space-y-5"
    >
      <div>
        <FieldLabel icon={MapPin}>City</FieldLabel>
        <SearchableDropdown
          label="Select City"
          placeholder="Search city"
          searchPlaceholder="Type a city name"
          value={cityUri}
          options={cityOptions}
          onChange={(uri) => {
            setCityUri(uri);
            setLocation('');
          }}
        />
      </div>

      <div>
        <FieldLabel icon={Building2}>{areaLabel}</FieldLabel>
        <SearchableDropdown
          label="Select Area"
          placeholder={cityUri ? 'All Areas' : 'Select Area'}
          searchPlaceholder="Type an area name"
          value={location}
          options={localities.map((l) => ({
            value: l,
            label: l,
            keywords: RELATED_AREA_SEARCHES[cityUri]?.[l.toLowerCase()],
          }))}
          onChange={setLocation}
          disabled={!cityUri}
        />
      </div>

      {showApartmentType && <div>
        <FieldLabel icon={BedDouble}>Apartment Type</FieldLabel>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {APT_TYPES.map((t) => {
            const active = aptType === t;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => setAptType(active ? '' : t)}
                className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F59A16] border-[#F59A16] text-[#1f1f1f] font-bold'
                    : 'border-[#E0E0E0] text-[#3F3F3F] hover:border-[#F59A16]'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>}

      <button
        type="submit"
        disabled={isSearching}
        aria-busy={isSearching}
        className="w-full px-6 py-3 sm:py-3.5 rounded-full bg-[#F59A16] hover:bg-[#e08a0b] text-[#1f1f1f] font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-wait disabled:opacity-80"
      >
        {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
        <span>{isSearching ? 'Searching…' : 'Search'}</span>
      </button>
    </form>
  );
}
