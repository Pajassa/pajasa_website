'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function WhyEnterprisesChooseUs() {
  return (
    <section className="pt-16 sm:pt-20 pb-8 sm:pb-10 bg-[#FAFAF8] text-[#3F3F3F] border-t border-[#E8E8E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-[#3F3F3F]">
            Fully furnished serviced apartments for corporate stays across India
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#666666]">
            <p>
              <strong className="font-bold text-[#3F3F3F]">PAJASA Apartments</strong>{' '}
              provides fully furnished serviced apartments for business travellers, employee relocations, extended stays, monthly or long-term lease agreements, Medical tourists, expats, and more. Our
              corporate serviced apartments provide essential amenities, spacious living areas and flexible accommodation options. We have a
              presence across 10+ business cities in India, including Mumbai, Pune, Delhi, Bangalore, Chennai, Hyderabad &amp; more.
            </p>
            <p>
              Whether you need accommodation for several months or a longer corporate assignment, PAJASA helps you find suitable serviced
              apartments.
            </p>
          </div>
          <Link
            href="/properties"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F59A16] hover:bg-[#e08a0b] text-[#1f1f1f] font-bold text-sm shadow-md transition-all hover:-translate-y-0.5"
          >
            <span>Explore Properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="hidden md:block rounded-2xl overflow-hidden shadow-lg border border-[#E8E8E8]"
        >
          <img
            src="/images/furnished-serviced-apartment.jpg"
            alt="Fully furnished PAJASA serviced apartment with living room, dining area and kitchen"
            width={1400}
            height={788}
            loading="lazy"
            decoding="async"
            className="w-full h-auto aspect-[16/9] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
