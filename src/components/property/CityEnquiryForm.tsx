'use client';

import { useId, useState, type FormEvent } from 'react';

const EMAIL = 'info@pajasaapartments.com';

const field =
  'w-full min-w-0 min-h-11 rounded-xl border border-[#DADADA] bg-white px-3 py-2.5 text-base sm:text-sm text-[#3F3F3F] placeholder:text-[#737373] outline-none transition focus:border-[#A15B00] focus:ring-2 focus:ring-[#F59A16]/30';
const label = 'mb-1.5 block text-sm font-semibold text-[#3F3F3F]';

function todayInBrowser() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function earliestCheckOut(checkIn: string, today: string) {
  if (!checkIn || checkIn < today) return today || undefined;
  const dayAfterCheckIn = new Date(`${checkIn}T00:00:00Z`);
  if (!Number.isFinite(dayAfterCheckIn.getTime())) return checkIn;
  dayAfterCheckIn.setUTCDate(dayAfterCheckIn.getUTCDate() + 1);
  return dayAfterCheckIn.toISOString().slice(0, 10);
}

export function CityEnquiryForm({ cityName, areaName }: { cityName: string; areaName?: string }) {
  const id = useId();
  const [today, setToday] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [dateError, setDateError] = useState('');
  const [draft, setDraft] = useState<{ href: string; text: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = new FormData(form);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const arriving = read('checkin');
    const departing = read('checkout');
    const currentDate = todayInBrowser();
    let message = '';
    if (arriving && arriving < currentDate) {
      message = 'Choose a check-in date from today onward.';
    } else if (Boolean(arriving) !== Boolean(departing)) {
      message = 'Enter both dates or leave both blank if your dates are flexible.';
    } else if (arriving && departing <= arriving) {
      message = 'Check-out must be after check-in.';
    }
    setDateError(message);
    if (message) {
      const fieldToCorrect = arriving && arriving >= currentDate ? 'checkout' : 'checkin';
      form.querySelector<HTMLInputElement>('input[name="' + fieldToCorrect + '"]')?.focus();
      return;
    }

    const preferredArea = read('area');
    const location = preferredArea ? `${preferredArea}, ${cityName}` : cityName;
    const subject = `Corporate quote request for ${location}`;
    const body = [
      `Name: ${read('name')}`,
      `Work email: ${read('email')}`,
      `City: ${cityName}`,
      `Preferred area: ${preferredArea || 'Flexible'}`,
      `Check-in: ${arriving || 'Flexible'}`,
      `Check-out: ${departing || 'Flexible'}`,
    ].join('\n');
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ href, text: `To: ${EMAIL}\nSubject: ${subject}\n\n${body}` });
    window.location.href = href;
  }

  const dateHint = `${id}-date-hint`;
  const dateErrorId = `${id}-date-error`;
  const dateDescription = dateError ? `${dateHint} ${dateErrorId}` : dateHint;

  return (
    <form
      onSubmit={onSubmit}
      onChange={() => setDraft(null)}
      aria-labelledby="quote-heading"
      className="min-w-0 space-y-4 rounded-2xl border border-[#E8E8E8] bg-white p-5 text-[#3F3F3F] shadow-sm [color-scheme:light] sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${id}-name`} className={label}>Full name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} className={field} />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-email`} className={label}>Work email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} className={field} />
        </div>
      </div>

      <fieldset className="min-w-0" onFocus={() => setToday(todayInBrowser())}>
        <legend className="sr-only">Stay dates</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={`${id}-in`} className={label}>Check-in</label>
            <input
              id={`${id}-in`}
              name="checkin"
              type="date"
              min={today || undefined}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setDateError('');
              }}
              aria-describedby={dateDescription}
              aria-invalid={Boolean(dateError)}
              className={field}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor={`${id}-out`} className={label}>Check-out</label>
            <input
              id={`${id}-out`}
              name="checkout"
              type="date"
              min={earliestCheckOut(checkIn, today)}
              onChange={() => setDateError('')}
              aria-describedby={dateDescription}
              aria-invalid={Boolean(dateError)}
              className={field}
            />
          </div>
        </div>
        <p id={dateHint} className="mt-2 text-xs text-[#5F5F5F]">Leave both dates blank if your stay is flexible.</p>
        {dateError && <p id={dateErrorId} role="alert" className="mt-1 text-sm font-medium text-red-700">{dateError}</p>}
      </fieldset>

      <div>
        <label htmlFor={`${id}-area`} className={label}>
          Preferred area <span className="font-normal text-[#666666]">(optional)</span>
        </label>
        <input id={`${id}-area`} name="area" placeholder={`Area in ${cityName}`} defaultValue={areaName} maxLength={120} className={field} />
      </div>

      <button type="submit" className="min-h-11 w-full cursor-pointer rounded-xl bg-[#F59A16] px-4 py-3 text-sm font-bold text-[#3F3F3F] transition hover:bg-[#E08905]">
        Open email draft
      </button>
      {draft && (
        <div className="space-y-2 rounded-xl border border-[#E8E8E8] bg-[#FAFAF8] p-3 text-sm">
          <p role="status">Review and send your request from your email app.</p>
          <a href={draft.href} className="inline-block font-semibold underline underline-offset-2">Reopen email draft</a>
          <details>
            <summary className="cursor-pointer font-semibold">Show details to copy</summary>
            <textarea
              aria-label="Quote request details"
              readOnly
              value={draft.text}
              rows={6}
              onFocus={(e) => e.currentTarget.select()}
              className={`${field} mt-2 resize-y`}
            />
          </details>
        </div>
      )}
    </form>
  );
}
