'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';

const EMAIL = 'info@pajasaapartments.com';
const CITIES = ['Mumbai', 'Goa', 'Pune', 'Bangalore', 'Jaipur', 'Dubai', 'Other'];
const TYPES = ['Apartment', 'Villa', 'Studio', 'Serviced Apartment', 'Furnished Home'];
export const PLANS = [
  { key: 'basic', label: 'Basic Plan' },
  { key: 'core', label: 'Core Plan (Most Popular)' },
  { key: 'pro', label: 'Pro Plan' },
];

const field =
  "w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-base sm:text-sm text-[#22262c] placeholder:text-slate-400 outline-none focus:border-[#F59A16] focus:ring-2 focus:ring-[#F59A16]/20 transition-all [color-scheme:light]";
const label = 'block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5';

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
    <form onSubmit={onSubmit} onChange={() => setDraft(null)} aria-labelledby="assessment-form-heading" className="bg-white text-[#22262c] rounded-3xl p-7 sm:p-9 shadow-2xl">
      <h3 id="assessment-form-heading" className="font-['Plus_Jakarta_Sans'] font-bold text-xl mb-6">Property Assessment Form</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${id}-name`} className={label}>Full Name *</label>
          <input id={`${id}-name`} name="name" required pattern=".*\S.*" maxLength={120} autoComplete="name" placeholder="e.g., Priya Nair" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>Email Address *</label>
          <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="name@example.com" className={field} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <div>
          <label htmlFor={`${id}-phone`} className={label}>Phone Number *</label>
          <input id={`${id}-phone`} name="phone" type="tel" required inputMode="tel" maxLength={20} pattern="[0-9+()\-\s]{7,20}" autoComplete="tel" placeholder="+91 98765 43210" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-city`} className={label}>City</label>
          <select id={`${id}-city`} name="city" className={field}>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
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

      <div className="mt-4">
        <label htmlFor={`${id}-notes`} className={label}>Notes (Optional)</label>
        <textarea id={`${id}-notes`} name="notes" rows={3} maxLength={1500} placeholder="Tell us about bedrooms, locality, furnishing status, or rental goals..." className={`${field} resize-none`} />
      </div>

      <button type="submit" className="w-full mt-6 py-3.5 px-6 rounded-xl bg-[#F59A16] hover:bg-[#E08905] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#F59A16]/20 transition-all flex items-center justify-center gap-2 cursor-pointer">
        <span>Request Property Assessment Quote</span>
        <Send className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      {draft && (
        <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-[#faf9f6] p-3 text-sm text-[#3F3F3F]">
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
