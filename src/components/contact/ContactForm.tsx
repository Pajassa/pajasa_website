'use client';

import { useState, type FormEvent } from 'react';
import { Check, Send } from 'lucide-react';

const EMAIL = 'info@pajasaapartments.com';

const input =
  'w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all';
const label = 'block text-xs font-bold text-[#1E293B] mb-1.5';
const Required = () => <span className="text-[#F59E0B]">*</span>;

/**
 * Contact form. Like the site's other enquiry forms, it opens the visitor's
 * email app with the message filled in, addressed to the corporate desk.
 */
export function ContactForm() {
  const [mailto, setMailto] = useState('');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const city = read('city');
    const subject = city ? `Website enquiry: stay in ${city}` : 'Website enquiry';
    const body = [
      `Name: ${read('name')}`,
      `Email: ${read('email')}`,
      `Phone: ${read('phone') || 'Not given'}`,
      `City: ${city || 'Not given'}`,
      '',
      'Message:',
      read('message'),
    ].join('\n');
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailto(href);
    window.location.href = href;
  };

  if (mailto) {
    return (
      <div className="mt-5 p-5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3.5" role="status">
        <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
          <Check className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-sm text-emerald-950">Your message is ready for the PAJASA Corporate Desk</h3>
          <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
            We opened your email app with the message filled in. Press send there and our 24/7 Corporate Concierge team
            will get back to you shortly with availability and GST-compliant tariff options. If nothing opened, email us at{' '}
            <a href={`mailto:${EMAIL}`} className="font-bold underline">{EMAIL}</a>.
          </p>
          <div className="mt-3 flex flex-wrap gap-4">
            <a href={mailto} className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline">
              Open email again
            </a>
            <button
              type="button"
              onClick={() => setMailto('')}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contactName" className={label}>Your Name <Required /></label>
          <input id="contactName" name="name" type="text" required autoComplete="name" placeholder="Full Name" className={input} />
        </div>
        <div>
          <label htmlFor="contactEmail" className={label}>Email Address <Required /></label>
          <input id="contactEmail" name="email" type="email" required autoComplete="email" placeholder="name@company.com" className={input} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contactPhone" className={label}>Phone Number</label>
          <input id="contactPhone" name="phone" type="tel" autoComplete="tel" placeholder="+91 77387 77602" className={input} />
        </div>
        <div>
          <label htmlFor="contactCity" className={label}>City</label>
          <input id="contactCity" name="city" type="text" placeholder="Enter your required city" className={input} />
        </div>
      </div>

      <div>
        <label htmlFor="contactMessage" className={label}>Message <Required /></label>
        <textarea
          id="contactMessage"
          name="message"
          rows={3}
          required
          placeholder="Tell us how we can assist you"
          className={`${input} resize-y`}
        />
      </div>

      <div className="pt-0.5">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#111827] font-display font-extrabold text-xs uppercase tracking-wider shadow-xs transition-all cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
          <span>Send Message</span>
        </button>
      </div>
    </form>
  );
}
