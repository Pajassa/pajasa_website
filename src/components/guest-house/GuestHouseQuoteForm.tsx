'use client';

import { useId, useState, type FormEvent } from 'react';

const EMAIL = 'info@pajasaapartments.com';

const field =
  'w-full px-4 py-2.5 rounded-lg bg-white border border-[#E6E1D6] text-base sm:text-sm text-[#1E3A4C] placeholder:text-[#8A8F98] focus:outline-none focus:ring-2 focus:ring-[#F59A16]/25 focus:border-[#F59A16] [color-scheme:light]';
const label = 'block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5';

const SERVICES = ['Full Guest House Management', 'Guest House Administration', 'Housekeeping & Hospitality', 'Maintenance & Repairs', 'Security & Compliance'];

/**
 * Quote form: opens the visitor's email app with the request filled in (the site has no form backend).
 * With cityName the select lists that city's localities; without it (the India hub) it lists cities.
 */
export function GuestHouseQuoteForm({ cityName, localities }: { cityName?: string; localities: string[] }) {
  const id = useId();
  const [draft, setDraft] = useState<{ href: string; text: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const place = cityName ? `${read('locality')}, ${cityName}` : read('locality');
    const subject = `Guest house management quote: ${place}`;
    const body = [
      `Name: ${read('name')}`,
      `Company: ${read('company') || 'Not given'}`,
      `Email: ${read('email')}`,
      `Phone: ${read('phone')}`,
      `${cityName ? 'Locality' : 'City'}: ${place}`,
      `Service: ${read('service')}`,
      '',
      'Requirements:',
      read('message') || 'Not given',
    ].join('\n');
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ href, text: `To: ${EMAIL}\nSubject: ${subject}\n\n${body}` });
    window.location.href = href;
  }

  return (
    <form onSubmit={onSubmit} onChange={() => setDraft(null)} aria-labelledby="quote-heading" className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${id}-name`} className={label}>Name *</label>
          <input id={`${id}-name`} name="name" required pattern=".*\S.*" maxLength={120} autoComplete="name" placeholder="Full Name" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-company`} className={label}>Company</label>
          <input id={`${id}-company`} name="company" maxLength={120} autoComplete="organization" placeholder="Company Name" className={field} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${id}-email`} className={label}>Email *</label>
          <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="name@company.com" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>Phone *</label>
          <input id={`${id}-phone`} name="phone" type="tel" required inputMode="tel" maxLength={20} pattern="[0-9+()\-\s]{7,20}" autoComplete="tel" placeholder="+91 98XXX XXXXX" className={field} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${id}-locality`} className={label}>{cityName ? 'Locality / Area *' : 'City *'}</label>
          <select id={`${id}-locality`} name="locality" required className={field}>
            {localities.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-service`} className={label}>Service Type</label>
          <select id={`${id}-service`} name="service" className={field}>
            {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={label}>Message</label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          maxLength={1500}
          placeholder={`Tell us about your ${cityName ? `${cityName} ` : ''}guest house location, number of rooms, and requirements...`}
          className={`${field} resize-none`}
        />
      </div>

      <button type="submit" className="w-full py-3 px-6 rounded-full bg-[#F59A16] hover:bg-[#E08905] text-[#1E3A4C] font-bold text-sm shadow-sm transition-colors cursor-pointer">
        Submit Quote Request
      </button>

      {draft && (
        <div className="space-y-2 rounded-xl border border-[#E8E8E8] bg-[#FAFAF8] p-3 text-sm text-[#3F3F3F]">
          <p role="status">Your email app should open with the request filled in. Press send there to reach our team.</p>
          <a href={draft.href} className="inline-block font-semibold underline underline-offset-2">Reopen email</a>
          <details>
            <summary className="cursor-pointer font-semibold">Show details to copy</summary>
            <textarea aria-label="Quote request details" readOnly value={draft.text} rows={8} onFocus={(e) => e.currentTarget.select()} className={`${field} mt-2 resize-y`} />
          </details>
        </div>
      )}
    </form>
  );
}
