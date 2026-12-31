'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { RENTAL_CITIES } from '@/data/rentalAgreement';

export type TocItem = { id: string; label: string; children?: { id: string; label: string }[] };

/**
 * Sticky table of contents: highlights the section being read and keeps that link
 * visible inside the sidebar when the list is taller than the screen.
 */
export function TocNav({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ids = items.flatMap((i) => [i.id, ...(i.children ?? []).map((c) => c.id)]);
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-18% 0px -70% 0px', threshold: 0 },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const aside = navRef.current?.closest('aside');
    const link = active ? navRef.current?.querySelector<HTMLElement>(`a[href="#${active}"]`) : null;
    if (!aside || !link || aside.scrollHeight <= aside.clientHeight) return;
    const top = aside.scrollTop + (link.getBoundingClientRect().top - aside.getBoundingClientRect().top) - aside.clientHeight / 2 + link.offsetHeight / 2;
    aside.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, [active]);

  const linkClass = (id: string) =>
    `transition-colors hover:text-[#D67800] ${active === id ? 'text-[#D67800] font-semibold' : ''}`;

  return (
    <nav ref={navRef}>
      <ol className="space-y-2.5 text-sm leading-snug text-slate-600">
        {items.map((item, i) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={`block ${linkClass(item.id)}`} aria-current={active === item.id ? 'location' : undefined}>
              <span className="font-semibold text-[#22262c] mr-1">{i + 1}.</span> {item.label}
            </a>
            {item.children && (
              <ul className="mt-2 ml-5 space-y-1.5 list-disc text-[13px] text-slate-500 marker:text-[#F59A16]">
                {item.children.map((c) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className={linkClass(c.id)} aria-current={active === c.id ? 'location' : undefined}>{c.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

const EMAIL = 'info@pajasaapartments.com';
const TYPES = ['11-Month Leave and License Agreement', 'Fixed-Term Lease Agreement', 'Month-to-Month Rental Agreement', 'Sublease Agreement'];
const ROLES = ['Landlord / Property Owner', 'Tenant / Renter', 'Broker / Representative'];

const field =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-[#22262c] placeholder:text-slate-400 focus:border-[#F59A16] focus:outline-none focus:ring-2 focus:ring-[#F59A16]/20 transition-colors [color-scheme:light]';
const label = 'block text-sm font-medium text-slate-800';
const req = <span className="text-[#D67800]" aria-hidden="true">*</span>;

/** "Request Your Online Rental Agreement" form: opens the visitor's email app with the request filled in (the site has no form backend). */
export function RentalAgreementForm() {
  const id = useId();
  const [draft, setDraft] = useState<{ href: string; text: string; city: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const subject = `Online rental agreement request: ${read('type')}, ${read('city')}`;
    const body = [
      `Name: ${read('name')}`,
      `Email: ${read('email')}`,
      `Phone: ${read('phone')}`,
      `City: ${read('city')}`,
      `Agreement type: ${read('type')}`,
      `Role: ${read('role')}`,
      `Notes: ${read('notes') || '-'}`,
    ].join('\n');
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ href, text: `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`, city: read('city') });
    window.location.href = href;
  }

  if (draft) {
    return (
      <div className="text-center py-8 space-y-4">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#FFF1DC] text-[#D67800] flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="space-y-2" role="status">
          <h3 className="text-xl font-bold text-[#22262c]">Almost done: press send in your email app</h3>
          <p className="text-[15px] leading-relaxed text-slate-600 max-w-md mx-auto">
            Your email app should open with your online rental agreement request for <span className="font-semibold text-[#22262c]">{draft.city}</span> filled in.
            Once you send it, our PAJASA team will reach out to help with drafting, stamp duty and registration.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a href={draft.href} className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#F59A16] hover:bg-[#E08905] text-white text-sm font-semibold transition-colors">Reopen email</a>
          <button type="button" onClick={() => setDraft(null)} className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-slate-300 bg-white hover:border-[#F59A16] hover:text-[#D67800] text-sm font-semibold text-slate-700 transition-colors cursor-pointer">
            Submit Another Request
          </button>
        </div>
        <details className="text-left text-xs text-slate-600 max-w-md mx-auto">
          <summary className="cursor-pointer font-semibold">No email app? Show the details to copy</summary>
          <textarea aria-label="Request details" readOnly value={draft.text} rows={8} onFocus={(e) => e.currentTarget.select()} className={`${field} mt-2 resize-y`} />
        </details>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} aria-labelledby="rental-form-heading" className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor={`${id}-name`} className={label}>Full Name {req}</label>
          <input id={`${id}-name`} name="name" required pattern=".*\S.*" maxLength={120} autoComplete="name" placeholder="Enter your full name" className={field} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor={`${id}-email`} className={label}>Email Address {req}</label>
          <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" className={field} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor={`${id}-phone`} className={label}>Phone Number {req}</label>
          <input id={`${id}-phone`} name="phone" type="tel" required inputMode="tel" maxLength={20} pattern="[0-9+()\-\s]{7,20}" autoComplete="tel" placeholder="+91 98765 43210" className={field} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor={`${id}-city`} className={label}>City {req}</label>
          <select id={`${id}-city`} name="city" required defaultValue="" className={field}>
            <option value="" disabled>Select a city</option>
            {RENTAL_CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${id}-type`} className={label}>Agreement Type {req}</label>
        <select id={`${id}-type`} name="type" required defaultValue="" className={field}>
          <option value="" disabled>Select agreement type</option>
          {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <fieldset className="space-y-2.5">
        <legend className={label}>Role</legend>
        <div className="flex flex-wrap gap-3">
          {ROLES.map((r, i) => (
            <label key={r} className="cursor-pointer">
              <input type="radio" name="role" value={r} defaultChecked={i === 0} className="peer sr-only" />
              <span className="inline-flex items-center px-4 py-2 rounded-full border border-slate-300 bg-white text-sm font-medium text-slate-700 peer-checked:border-[#F59A16] peer-checked:bg-[#FFF7EB] peer-checked:text-[#B86400] peer-focus-visible:ring-2 peer-focus-visible:ring-[#F59A16]/40 hover:border-slate-400 transition-colors">
                {r}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-1.5">
        <label htmlFor={`${id}-notes`} className={label}>
          Additional Notes / Requirements <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <textarea id={`${id}-notes`} name="notes" rows={4} maxLength={1500} placeholder="Share any preferred clauses, timeline, or property details..." className={`${field} resize-y`} />
      </div>

      <div className="pt-1">
        <button type="submit" className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#F59A16] hover:bg-[#E08905] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer">
          <span>Submit Request</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </form>
  );
}
