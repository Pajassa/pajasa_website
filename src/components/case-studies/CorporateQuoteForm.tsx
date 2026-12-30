'use client';

import { useId, useState, type FormEvent } from 'react';

const EMAIL = 'info@pajasaapartments.com';
const CITIES = ['Mumbai', 'Bengaluru', 'Pune', 'Hyderabad', 'Delhi NCR', 'Chennai'];

const field =
  'w-full px-4 py-2.5 rounded-lg bg-white border border-[#E6E1D6] text-base sm:text-sm text-[#1E3A4C] placeholder:text-[#8A8F98] focus:outline-none focus:ring-2 focus:ring-[#F59A16]/25 focus:border-[#F59A16] [color-scheme:light]';
const label = 'block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5';

/** Corporate quote form: opens the visitor's email app with the request filled in (the site has no form backend). */
export function CorporateQuoteForm() {
  const id = useId();
  const [draft, setDraft] = useState<{ href: string; text: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const subject = `Corporate stay quote: ${read('city')}`;
    const body = [
      `Name: ${read('name')}`,
      `Work email: ${read('email')}`,
      `Phone: ${read('phone')}`,
      `Preferred city: ${read('city')}`,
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
          <label htmlFor={`${id}-name`} className={label}>Full Name *</label>
          <input id={`${id}-name`} name="name" required pattern=".*\S.*" maxLength={120} autoComplete="name" placeholder="Full Name" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>Work Email *</label>
          <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="name@company.com" className={field} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${id}-phone`} className={label}>Phone Number *</label>
          <input id={`${id}-phone`} name="phone" type="tel" required inputMode="tel" maxLength={20} pattern="[0-9+()\-\s]{7,20}" autoComplete="tel" placeholder="+91 98XXX XXXXX" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-city`} className={label}>Preferred City *</label>
          <select id={`${id}-city`} name="city" required className={field}>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className={label}>Your Requirements</label>
        <textarea id={`${id}-message`} name="message" rows={4} maxLength={1500} placeholder="Number of guests, length of stay, preferred locality..." className={`${field} resize-none`} />
      </div>
      <button type="submit" className="w-full py-3 px-6 rounded-full bg-[#F59A16] hover:bg-[#E08905] text-[#1E3A4C] font-bold text-sm shadow-sm transition-colors cursor-pointer">
        Submit Enquiry
      </button>
      {draft && (
        <div className="space-y-2 rounded-xl border border-[#E8E8E8] bg-[#FAFAF8] p-3 text-sm text-[#3F3F3F]">
          <p role="status">Your email app should open with the enquiry filled in. Press send there to reach our corporate team.</p>
          <a href={draft.href} className="inline-block font-semibold underline underline-offset-2">Reopen email</a>
          <details>
            <summary className="cursor-pointer font-semibold">Show details to copy</summary>
            <textarea aria-label="Enquiry details" readOnly value={draft.text} rows={8} onFocus={(e) => e.currentTarget.select()} className={`${field} mt-2 resize-y`} />
          </details>
        </div>
      )}
    </form>
  );
}
