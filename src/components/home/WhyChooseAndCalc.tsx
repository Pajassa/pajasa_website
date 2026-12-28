'use client';

import React, { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator, ChevronDown, Coins, FileText, Lock, TrendingUp } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const EMAIL = 'info@pajasaapartments.com';
const GUEST_OPTIONS = ['1', '2', '3–5', '6–10', '11–20', '21–50', '50+'];
const DURATION_OPTIONS = ['Less than 1 week', '1–4 weeks', '1–3 months', '3–6 months', '6–12 months', '1–3 years'];

const field =
  'w-full min-w-0 h-11 rounded-lg border border-[#DDE3EA] bg-white px-3.5 text-base sm:text-sm text-[#1E3A4C] placeholder:text-[#8A8F98] outline-none transition focus:border-[#F59A16] focus:ring-2 focus:ring-[#F59A16]/25';

function Field({ id, label, required, children }: { id: string; label: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-[#1E3A4C]">
        {label}{required && <span className="text-[#F59A16]"> *</span>}
      </label>
      {children}
    </div>
  );
}

function Select({ id, name, placeholder, options, required }: { id: string; name: string; placeholder: string; options: string[]; required?: boolean }) {
  return (
    <div className="relative">
      <select id={id} name={name} required={required} defaultValue="" className={`${field} cursor-pointer appearance-none pr-10`}>
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => <option key={o} value={o} className="text-[#1E3A4C]">{o}</option>)}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#1E3A4C]" />
    </div>
  );
}

type CityItem = { name: string; taxonomy?: string; custom_uri?: string | null };

/** Corporate accommodation section on the home page: savings calculator and quote request form */
export function WhyChooseAndCalc() {
  const id = useId();
  const [employees, setEmployees] = useState(5);
  const [days, setDays] = useState(30);
  const [cities, setCities] = useState<string[]>([]);
  const [draft, setDraft] = useState<string | null>(null);
  const hotelCost = employees * days * 8500;
  const pajasaCost = employees * days * 4500;
  const savings = hotelCost - pajasaCost;
  const gst = Math.round(pajasaCost * 0.12);

  // City pages (in/mumbai, ae/dubai …), like the city enquiry form
  useEffect(() => {
    let cancelled = false;
    fetch('/api/location-data?view=cities')
      .then((r) => (r.ok ? (r.json() as Promise<{ items: CityItem[] }>) : Promise.reject()))
      .then(({ items }) => {
        if (cancelled) return;
        const names = items
          .filter((c) => c.taxonomy === 'listing-city' && (c.custom_uri || '').replace(/^\/+|\/+$/g, '').split('/').length === 2)
          .map((c) => c.name);
        setCities([...new Set(names)].sort((a, b) => a.localeCompare(b)));
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  // Opens the visitor's email app with the request filled in, like the site's other enquiry forms
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const subject = `Corporate accommodation quote: ${read('company')}${read('city') ? `, ${read('city')}` : ''}`;
    const body = [
      `Company: ${read('company')}`,
      `Contact person: ${read('name')}`,
      `Business email: ${read('email')}`,
      `Phone: ${read('phone')}`,
      `City required: ${read('city') || 'Not given'}`,
      `Number of guests: ${read('guests') || 'Not given'}`,
      `Duration of stay: ${read('duration') || 'Not given'}`,
      '',
      `Savings calculator: ${employees} executives for ${days} days, estimated PAJASA cost ${formatCurrency(pajasaCost)}`,
    ].join('\n');
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(href);
    window.location.href = href;
  }

  return (
    <section id="why-us" className="relative overflow-hidden py-12 sm:py-16 bg-[#F7F9FC] border-t border-[#E8E8E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 sm:mb-10 max-w-4xl text-center"
        >
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="hidden sm:block h-px flex-1 max-w-[17rem] bg-[#F59A16]/30" />
            <span className="rounded-full bg-[#FDE3B4] px-5 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#1E3A4C]">
              Corporate Accommodation
            </span>
            <span aria-hidden="true" className="hidden sm:block h-px flex-1 max-w-[17rem] bg-[#F59A16]/30" />
          </div>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold tracking-tight text-[#1E3A4C]">
            Corporate Accommodation &amp; Cost-Saving Solutions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A5563] leading-relaxed">
            PAJASA provides furnished corporate accommodation for business travel, employee relocation,
            medical stays and long-term corporate assignments across India.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left: Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white border border-[#E8E8E8] rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="inline-flex p-3 rounded-2xl bg-orange-50">
                <Calculator className="w-7 h-7 text-[#F59A16]" strokeWidth={1.75} />
              </div>
              <h3 className="text-2xl lg:text-[1.375rem] xl:text-[1.8rem] font-extrabold tracking-tight text-[#1E3A4C]">Corporate Savings Calculator</h3>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-[#1E3A4C]">Number of Executives</span>
                <span className="text-[#F59A16] font-extrabold">{employees} People</span>
              </div>
              <input type="range" aria-label="Number of executives" min={1} max={50} value={employees}
                onChange={(e) => setEmployees(Number(e.target.value))}
                className="w-full h-2 rounded-lg bg-slate-100 accent-[#F59A16] cursor-pointer" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-[#1E3A4C]">Stay Duration</span>
                <span className="text-[#F59A16] font-extrabold">{days} Days</span>
              </div>
              <input type="range" aria-label="Stay duration in days" min={5} max={180} step={5} value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full h-2 rounded-lg bg-slate-100 accent-[#F59A16] cursor-pointer" />
            </div>

            <div className="relative rounded-xl bg-orange-50/70 border border-orange-100 p-5 space-y-2">
              <Coins aria-hidden="true" className="absolute right-5 top-5 w-14 h-14 text-[#F59A16]/40" strokeWidth={1.5} />
              <span className="text-xs sm:text-sm font-extrabold text-[#E8590C] uppercase tracking-wider block">Estimated Savings</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#1E3A4C]">{formatCurrency(savings)}</div>
              <p className="flex items-center gap-1.5 text-sm text-emerald-700 font-bold">
                <TrendingUp aria-hidden="true" className="w-4 h-4" strokeWidth={2.5} />+ {formatCurrency(gst)} GST credit claimable
              </p>
              <div className="flex justify-between gap-3 text-sm text-[#4A5563] pt-3 border-t border-orange-100">
                <span>Hotel: <span className="line-through">{formatCurrency(hotelCost)}</span></span>
                <span>PAJASA: <strong className="text-[#1E3A4C]">{formatCurrency(pajasaCost)}</strong></span>
              </div>
            </div>

            <p className="text-center text-sm text-[#4A5563]">Compare accommodation costs and explore potential corporate savings.</p>
          </motion.div>

          {/* Right: Quote request form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white border border-[#E8E8E8] rounded-2xl p-6 sm:p-8 shadow-sm [color-scheme:light]"
          >
            <div className="mb-5 flex items-center gap-4">
              <div className="inline-flex shrink-0 p-3.5 rounded-full bg-[#1E3A4C]">
                <FileText className="w-6 h-6 text-white" strokeWidth={1.75} />
              </div>
              <div>
                <h3 id={`${id}-quote`} className="text-lg sm:text-xl xl:text-[1.25rem] font-extrabold tracking-tight text-[#1E3A4C] leading-snug">Request a corporate accommodation quote</h3>
                <p className="mt-0.5 text-sm text-[#4A5563]">Share your accommodation requirements. Our team will get back to you.</p>
              </div>
            </div>

            <form onSubmit={onSubmit} onChange={() => setDraft(null)} aria-labelledby={`${id}-quote`} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id={`${id}-company`} label="Company Name" required>
                  <input id={`${id}-company`} name="company" autoComplete="organization" required pattern=".*\S.*" maxLength={120} placeholder="Enter company name" className={field} />
                </Field>
                <Field id={`${id}-name`} label="Contact Person" required>
                  <input id={`${id}-name`} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} placeholder="Enter your name" className={field} />
                </Field>
                <Field id={`${id}-email`} label="Business Email" required>
                  <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="Enter email address" className={field} />
                </Field>
                <Field id={`${id}-phone`} label="Phone Number" required>
                  <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={20} pattern="[0-9+()\-\s]{7,20}" placeholder="Enter phone number" className={field} />
                </Field>
                <Field id={`${id}-city`} label="City Required" required>
                  <Select id={`${id}-city`} name="city" placeholder="Select city" options={cities} required />
                </Field>
                <Field id={`${id}-guests`} label="Number of Guests">
                  <Select id={`${id}-guests`} name="guests" placeholder="Select number of guests" options={GUEST_OPTIONS} />
                </Field>
              </div>
              <Field id={`${id}-duration`} label="Duration of Stay">
                <Select id={`${id}-duration`} name="duration" placeholder="Select duration" options={DURATION_OPTIONS} />
              </Field>

              <button type="submit"
                className="group flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F59A16] hover:bg-[#e08a0b] text-[#1E3A4C] font-extrabold text-sm uppercase tracking-wider transition-all">
                Get Corporate Quote
                <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5" />
              </button>
              {draft ? (
                <p role="status" className="text-center text-sm text-[#4A5563]">
                  Your email app should open with the request filled in. Press send there to reach our team.{' '}
                  <a href={draft} className="font-semibold underline underline-offset-2">Open again</a>
                </p>
              ) : (
                <p className="flex items-center justify-center gap-1.5 text-sm text-[#4A5563]">
                  <Lock aria-hidden="true" className="w-4 h-4 text-[#1E3A4C]" />Our corporate team will contact you.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
