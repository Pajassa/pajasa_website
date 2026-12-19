'use client';

import Link from 'next/link';
import { Bath, Home, MapPin, Users } from 'lucide-react';
import { Property } from '@/types';
import { apartmentType, formatCurrency } from '@/lib/utils';
import { getImageUrl } from '@/lib/api';

interface PropertyCardProps {
  property: Property;
  badgeText?: string;
}

export function PropertyCard({ property, badgeText }: PropertyCardProps) {
  const cardImage = getImageUrl(property.images?.[0]);
  const href = property.href || `/properties/${property.slug}`;
  const typeLabel =
    badgeText && !['POPULAR', 'BEST VALUE', 'PREMIUM', 'LUXURY'].includes(badgeText)
      ? badgeText
      : apartmentType(property);
  const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

  return (
    <article className="group relative bg-white border border-[#E8E8E8] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        {/* Image */}
        <div className="relative h-52 overflow-hidden bg-slate-100">
          <img loading="lazy" decoding="async"
            src={cardImage}
            alt={property.imageAlts?.[property.images?.[0]] ?? property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <span className="px-2.5 py-1 rounded-lg bg-[#F59A16] text-[#1f1f1f] text-xs font-bold">{typeLabel}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {(property.locality || property.city) && <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E08905] mb-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
            <span className="truncate">{property.locality || property.city}</span>
          </div>}

          <Link href={href} className="block after:absolute after:inset-0">
            <h3 className="text-lg font-bold text-[#1f2937] group-hover:text-[#F59A16] transition-colors break-words">
              {property.title}
            </h3>
          </Link>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="text-xl font-extrabold text-[#1f2937]">{formatCurrency(property.pricePerNight)}</span>
              <span className="text-xs font-medium text-[#666666]"> / per night</span>
            </div>
            <Link
              href={`${href}#booking-form`}
              className="relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-[#f3bd5c] px-5 py-2.5 text-sm font-bold text-[#172033] shadow-sm hover:bg-[#e9a735] transition-colors whitespace-nowrap"
            >
              Enquire Now <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Specs */}
      <div className="px-5 py-3.5 bg-[#FAFAF8] border-t border-[#E8E8E8] grid grid-cols-3 divide-x divide-[#E8E8E8] text-center text-xs font-semibold text-[#3F3F3F]">
        <span className="flex items-center justify-center gap-1.5 whitespace-nowrap pr-2">
          <Home className="w-3.5 h-3.5 shrink-0 text-slate-500" strokeWidth={1.75} />
          {plural(property.bedrooms || 1, 'Bedroom')}
        </span>
        <span className="flex items-center justify-center gap-1.5 whitespace-nowrap px-2">
          <Bath className="w-3.5 h-3.5 shrink-0 text-slate-500" strokeWidth={1.75} />
          {plural(property.bathrooms || 1, 'Bath')}
        </span>
        <span className="flex items-center justify-center gap-1.5 whitespace-nowrap pl-2">
          <Users className="w-3.5 h-3.5 shrink-0 text-slate-500" strokeWidth={1.75} />
          {plural(property.maxGuests || 2, 'Guest')}
        </span>
      </div>
    </article>
  );
}
