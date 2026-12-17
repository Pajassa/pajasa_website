'use client';

import { useState, type FormEvent } from 'react';

const EMAIL = 'info@pajasaapartments.com';

const field =
  'w-full bg-[#F5F1E8] border border-[#E6DEC8] rounded-lg px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-[#526071]/60 focus:outline-none focus:border-[#D6B36A] transition-colors';
const label = 'block text-[11px] uppercase tracking-[0.18em] text-[#526071] font-medium mb-2';

/** "Write for us" pitch form. Opens the writer's email app with the pitch filled in. */
export function WriteForUsForm({ categories }: { categories: string[] }) {
  const [mailto, setMailto] = useState('');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const subject = `Write for us pitch: ${read('topic')}`;
    const body = [
      `Name: ${read('name')}`,
      `Email: ${read('email')}`,
      `Topic category: ${read('topic')}`,
      '',
      'Pitch summary:',
      read('pitch'),
    ].join('\n');
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailto(href);
    window.location.href = href;
  };

  if (mailto) {
    return (
      <div className="p-5 bg-[#F5F1E8] border border-[#D6B36A] rounded-lg text-center text-sm text-[#0B1F3A]" role="status">
        <span className="font-semibold text-[#B89448]">Your pitch is ready to send.</span> We opened your email app with it filled in.
        Press send there and our editors will reach out shortly. If nothing opened, email{' '}
        <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">{EMAIL}</a>.
        <div className="mt-3 flex justify-center gap-5 text-xs">
          <a href={mailto} className="underline underline-offset-4 hover:text-[#B89448]">Open email again</a>
          <button type="button" onClick={() => setMailto('')} className="underline underline-offset-4 hover:text-[#B89448] cursor-pointer">
            Send another pitch
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="writerName" className={label}>Name</label>
          <input id="writerName" name="name" type="text" required autoComplete="name" placeholder="Your full name" className={field} />
        </div>
        <div>
          <label htmlFor="writerEmail" className={label}>Email</label>
          <input id="writerEmail" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="writerTopic" className={label}>Topic Category</label>
        <select id="writerTopic" name="topic" required defaultValue="" className={field}>
          <option value="" disabled>Select a category</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="writerPitch" className={label}>Pitch Summary</label>
        <textarea
          id="writerPitch"
          name="pitch"
          rows={4}
          required
          placeholder="Share your proposed headline, target city, and key takeaways..."
          className={`${field} resize-y`}
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-xs text-[#526071]">All submissions are reviewed by the PAJASA editorial desk.</p>
        <button
          type="submit"
          className="px-8 py-3 bg-[#0B1F3A] text-[#F5F1E8] text-xs uppercase tracking-[0.18em] font-medium rounded-full hover:bg-[#132D52] transition-colors shrink-0 shadow-sm cursor-pointer"
        >
          Submit Pitch
        </button>
      </div>
    </form>
  );
}
