'use client';

import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, ChevronDown, Mail, MapPin, MessageSquareText, Phone, User } from 'lucide-react';

const EMAIL = 'info@pajasaapartments.com';

const field =
  'w-full min-w-0 min-h-12 rounded-xl border border-[#E6E1D6] bg-white px-4 py-3 text-base sm:text-sm text-[#1E3A4C] placeholder:text-[#8A8F98] outline-none transition focus:border-[#F59A16] focus:ring-2 focus:ring-[#F59A16]/25';

function Field({ id, icon: Icon, label, children }: { id: string; icon: React.ElementType; label: ReactNode; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 flex items-center gap-2.5 text-sm font-semibold text-[#1E3A4C]">
        <Icon aria-hidden="true" className="size-[18px] shrink-0 text-[#1E3A4C]" strokeWidth={2.25} />
        {label}
      </label>
      {children}
    </div>
  );
}

type CityItem = { name: string; taxonomy?: string; custom_uri?: string | null };

export function CityEnquiryForm({ cityName, areaName }: { cityName: string; areaName?: string }) {
  const id = useId();
  const [cities, setCities] = useState<string[]>([cityName]);
  const [draft, setDraft] = useState<{ href: string; text: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/location-data?view=cities')
      .then((r) => (r.ok ? (r.json() as Promise<{ items: CityItem[] }>) : Promise.reject()))
      .then(({ items }) => {
        if (cancelled) return;
        const names = items.filter((c) => c.taxonomy === 'listing-city' && (c.custom_uri || '').replace(/^\/+|\/+$/g, '').split('/').length === 2).map((c) => c.name);
        setCities([...new Set([cityName, ...names])].sort((a, b) => a.localeCompare(b)));
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [cityName]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const city = read('city') || cityName;
    const location = areaName && city === cityName ? `${areaName}, ${city}` : city;
    const subject = `Corporate quote request for ${location}`;
    const body = [
      `Name: ${read('name')}`,
      `Work email: ${read('email')}`,
      `Phone: ${read('phone') || 'Not given'}`,
      `Preferred city: ${location}`,
      '',
      'Requirements:',
      read('requirements') || 'Not given',
    ].join('\n');
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ href, text: `To: ${EMAIL}\nSubject: ${subject}\n\n${body}` });
    window.location.href = href;
  }

  return (
    <form
      onSubmit={onSubmit}
      onChange={() => setDraft(null)}
      aria-labelledby="quote-heading"
      className="min-w-0 space-y-5 rounded-3xl border border-[#EFEAE0] bg-[#FDFCFA] p-5 text-[#1E3A4C] shadow-[0_10px_40px_-12px_rgba(30,58,76,0.15)] [color-scheme:light] sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-name`} icon={User} label="Full Name">
          <input id={`${id}-name`} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} placeholder="Enter your name" className={field} />
        </Field>
        <Field id={`${id}-email`} icon={Mail} label="Work Email">
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com" className={field} />
        </Field>
        <Field id={`${id}-phone`} icon={Phone} label="Phone Number">
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={20} pattern="[0-9+()\-\s]{7,20}" placeholder="+91 98765 43210" className={field} />
        </Field>
        <Field id={`${id}-city`} icon={MapPin} label="Preferred City">
          <div className="relative">
            <select id={`${id}-city`} name="city" defaultValue={cityName} className={`${field} cursor-pointer appearance-none pr-11`}>
              <option value="" disabled>Select City</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-[#1E3A4C]" />
          </div>
        </Field>
      </div>

      <Field id={`${id}-req`} icon={MessageSquareText} label="Your Requirements">
        <textarea
          id={`${id}-req`}
          name="requirements"
          rows={2}
          maxLength={1500}
          placeholder={`Tell us about your requirement${areaName ? ` (e.g. dates, team size, near ${areaName})` : '...'}`}
          className={`${field} resize-y`}
        />
      </Field>

      <button
        type="submit"
        className="group flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F59A16] px-4 py-3.5 text-base font-bold text-[#1E3A4C] shadow-sm transition hover:bg-[#E08905]"
      >
        Submit Enquiry
        <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5" />
      </button>
      {draft && (
        <div className="space-y-2 rounded-xl border border-[#E8E8E8] bg-[#FAFAF8] p-3 text-sm">
          <p role="status">Your email app should open with the enquiry filled in. Press send there to reach our team.</p>
          <a href={draft.href} className="inline-block font-semibold underline underline-offset-2">Reopen email</a>
          <details>
            <summary className="cursor-pointer font-semibold">Show details to copy</summary>
            <textarea
              aria-label="Enquiry details"
              readOnly
              value={draft.text}
              rows={7}
              onFocus={(e) => e.currentTarget.select()}
              className={`${field} mt-2 resize-y`}
            />
          </details>
        </div>
      )}
    </form>
  );
}
