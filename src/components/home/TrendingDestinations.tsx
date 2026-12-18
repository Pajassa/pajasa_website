'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building } from 'lucide-react';
import { PAJASA_CITIES } from '@/data/mockData';
import { useCityPropertyCount } from '@/lib/useCityPropertyCount';

function CountBadge({ slug }: { slug: string }) {
  const count = useCityPropertyCount(`/in/${slug}/`);
  if (count === null || count === 0) return null;
  return (
    <div className="absolute top-4 left-4 z-10">
      <span className="px-3 py-1 rounded-md bg-[#F59A16] text-[#3F3F3F] text-[10px] font-extrabold flex items-center gap-1">
        <Building className="w-3.5 h-3.5" />
        {count} {count === 1 ? 'Property' : 'Properties'}
      </span>
    </div>
  );
}

export function TrendingDestinations() {
  return (
    <section className="pt-10 pb-20 bg-white text-[#3F3F3F] border-t border-[#E8E8E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#3F3F3F]">
            Top Cities
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] font-normal leading-relaxed">
            Serviced apartments located right next to India&apos;s major IT parks, financial districts, and business corridors.
          </p>
        </div>

        {/* 8 City Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PAJASA_CITIES.slice(0, 8).map((city, idx) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#E8E8E8] shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.14)] hover:-translate-y-1 transition-all duration-300"
            >
              <Link href={`/in/${city.slug}/`} prefetch={city.slug === 'mumbai' ? true : undefined} aria-label={`Service apartments in ${city.name}`} className="absolute inset-0 z-20" />

              <div className="relative h-56 overflow-hidden">
                <img loading="lazy" decoding="async"
                  src={`/images/cities/${city.slug}-700.webp`}
                  srcSet={`/images/cities/${city.slug}-400.webp 400w, /images/cities/${city.slug}-700.webp 700w`}
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  width={700}
                  height={551}
                  alt={city.name}
                  className="w-full h-full object-cover img-zoom"
                />
                <CountBadge slug={city.slug} />
              </div>

              <div className="p-5 space-y-1">
                <h3 className="text-xl font-extrabold text-[#3F3F3F] group-hover:text-[#F59A16] transition-colors">
                  {city.name}
                </h3>
                <p className="text-sm text-[#666666]">Service Apartments in {city.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

