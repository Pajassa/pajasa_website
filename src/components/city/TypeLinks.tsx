import Link from 'next/link';
import type { BackendProperty } from '@/lib/api';
import { transformBackendProperty } from '@/lib/api';
import { APARTMENT_TYPES, apartmentTypeBucket, locationTypePath, typeTitle } from '@/lib/utils';

/**
 * Crawlable links from a city/area page to its apartment-type pages (/in/mumbai/2-bhk/)
 * and back, on every city and area page. Only types with at least one listing are linked,
 * so no thin pages get links.
 */
export function TypeLinks({ items, basePath, current, place, className = 'bg-slate-50' }: {
  items: BackendProperty[];
  /** The location's own URL, e.g. "/in/mumbai/" */
  basePath: string;
  current: string;
  place: string;
  /** Background, matching the section below */
  className?: string;
}) {
  const counts = new Map<string, number>();
  for (const item of items) {
    const type = apartmentTypeBucket(transformBackendProperty(item));
    counts.set(type, (counts.get(type) ?? 0) + 1);
  }
  const types = APARTMENT_TYPES.filter((type) => counts.get(type));

  const pill = 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold transition-colors';
  const idle = `${pill} bg-white border-slate-200 text-[#3F3F3F] hover:border-[#F59A16] hover:text-[#e08a0b]`;
  const active = `${pill} bg-[#F59A16] border-[#F59A16] text-[#3F3F3F]`;

  return (
    <nav aria-label={`Apartment types in ${place}`} className={`${className} pt-8`}>
      {/* Same container as the listings below, so the bar lines up with their heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">Browse by type:</span>
        <Link href={basePath} className={current ? idle : active} aria-current={current ? undefined : 'page'}>
          All in {place} <span className="font-medium opacity-70">({items.length})</span>
        </Link>
        {types.map((type) => (
          <Link
            key={type}
            href={locationTypePath(basePath, type)}
            className={type === current ? active : idle}
            aria-current={type === current ? 'page' : undefined}
          >
            {typeTitle(type)} in {place} <span className="font-medium opacity-70">({counts.get(type)})</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
