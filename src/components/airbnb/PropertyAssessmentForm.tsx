'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';

const EMAIL = 'info@pajasaapartments.com';
const CITIES = ['Mumbai', 'Goa', 'Pune', 'Bangalore', 'Jaipur', 'Dubai', 'Other'];
const TYPES = ['Apartment', 'Villa', 'Studio', 'Serviced Apartment', 'Furnished Home'];
export const PLANS = [
  { key: 'basic', label: 'Basic Plan' },
  { key: 'core', label: 'Core Plan (Most Popular)' },
  { key: 'pro', label: 'Pro Plan' },
];

const field =
  'w-full px-4 py-2.5 rounded-lg bg-white border border-[#E6E1D6] text-base sm:text-sm text-[#1E3A4C] placeholder:text-[#8A8F98] focus:outline-none focus:ring-2 focus:ring-[#F59A16]/25 focus:border-[#F59A16] [color-scheme:light]';
const label = 'block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5';

/**
 * Property assessment form: opens the visitor's email app with the request filled in (the site has no form backend).
 * The plan table's "Select" links go to #plan-basic / #plan-core / #plan-pro; that picks the plan here.
 */
export function PropertyAssessmentForm() {
  const id = useId();
  const planRef = useRef<HTMLSelectElement>(null);
  const [draft, setDraft] = useState<{ href: string; text: string } | null>(null);

  useEffect(() => {
    const pick = () => {
      const key = location.hash.match(/^#plan-(basic|core|pro)$/)?.[1];
      const plan = PLANS.find((p) => p.key === key);
      if (!plan || !planRef.current) return;
      planRef.current.value = plan.label;
      document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' });
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const subject = `Airbnb property assessment: ${read('type')} in ${read('city')}`;
    const body = [
      `Name: ${read('name')}`,
      `Email: ${read('email')}`,
      `Phone: ${read('phone')}`,
      `City: ${read('city')}`,
      `Property type: ${read('type')}`,
      `Selected plan: ${read('plan')}`,
      '',
      'Notes:',
      read('notes') || 'Not given',
    ].join('\n');
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ href, text: `To: ${EMAIL}\nSubject: ${subject}\n\n${body}` });
    window.location.href = href;
  }

  return (
    <form onSubmit={onSubmit} onChange={() => setDraft(null)} aria-labelledby="assessment-form-heading" className="space-y-5">
      <div>
        <label htmlFor={`${id}-name`} className={label}>Full Name *</label>
        <input id={`${id}-name`} name="name" required pattern=".*\S.*" maxLength={120} autoComplete="name" placeholder="Full Name" className={field} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${id}-email`} className={label}>Email Address *</label>
          <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="name@example.com" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>Phone Number *</label>
          <input id={`${id}-phone`} name="phone" type="tel" required inputMode="tel" maxLength={20} pattern="[0-9+()\-\s]{7,20}" autoComplete="tel" placeholder="+91 98XXX XXXXX" className={field} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor={`${id}-city`} className={label}>City</label>
          <select id={`${id}-city`} name="city" className={field}>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-type`} className={label}>Property Type</label>
          <select id={`${id}-type`} name="type" className={field}>
            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-plan`} className={label}>Selected Plan</label>
          <select id={`${id}-plan`} name="plan" ref={planRef} defaultValue={PLANS[1].label} className={field}>
            {PLANS.map((p) => <option key={p.key} value={p.label}>{p.label}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-notes`} className={label}>Notes (Optional)</label>
        <textarea id={`${id}-notes`} name="notes" rows={3} maxLength={1500} placeholder="Location, size, furnishing, current listing link..." className={`${field} resize-none`} />
      </div>
      <button type="submit" className="w-full py-3 px-6 rounded-full bg-[#F59A16] hover:bg-[#E08905] text-[#1E3A4C] font-bold text-sm shadow-sm transition-colors cursor-pointer">
        Request Property Assessment Quote
      </button>
      {draft && (
        <div className="space-y-2 rounded-xl border border-[#E8E8E8] bg-[#FAFAF8] p-3 text-sm text-[#3F3F3F]">
          <p role="status">Your email app should open with the request filled in. Press send there to reach our team.</p>
          <a href={draft.href} className="inline-block font-semibold underline underline-offset-2">Reopen email</a>
          <details>
            <summary className="cursor-pointer font-semibold">Show details to copy</summary>
            <textarea aria-label="Assessment request details" readOnly value={draft.text} rows={8} onFocus={(e) => e.currentTarget.select()} className={`${field} mt-2 resize-y`} />
          </details>
        </div>
      )}
    </form>
  );
}
