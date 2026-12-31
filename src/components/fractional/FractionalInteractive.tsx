'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { InvestorDeckForm } from './InvestorDeckForm';

// Interactive parts of the fractional investment page, following the approved Google Sites demo:
// "Request Investor Deck" buttons open one popup form, and the FAQ keeps one answer open at a time.

const DIALOG_ID = 'investor-deck-dialog';

function openDeck() {
  const d = document.getElementById(DIALOG_ID) as HTMLDialogElement | null;
  if (d && !d.open) d.showModal();
}

/** A button that opens the investor deck popup. */
export function DeckButton({ className, children }: { className: string; children: ReactNode }) {
  return (
    <button type="button" onClick={openDeck} aria-haspopup="dialog" aria-controls={DIALOG_ID} className={className}>
      {children}
    </button>
  );
}

/** The investor deck popup (native dialog: Esc closes it and focus stays inside while open). */
export function InvestorDeckModal() {
  const ref = useRef<HTMLDialogElement>(null);

  // Old links to #investor-deck open the popup.
  useEffect(() => {
    if (location.hash === '#investor-deck') openDeck();
  }, []);

  return (
    <dialog
      ref={ref}
      id={DIALOG_ID}
      aria-labelledby="deck-heading"
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-3xl border border-[#E6E9E8] bg-white p-0 text-[#22262c] shadow-2xl backdrop:bg-[#22262c]/60 backdrop:backdrop-blur-xs"
    >
      <div className="bg-[#22262c] px-6 py-5 text-white flex justify-between items-center gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBB750] mb-0.5">PAJASA Service Apartments</p>
          <h2 id="deck-heading" className="text-lg font-extrabold">Request Investor Deck</h2>
        </div>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer">
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <div className="p-6">
        <InvestorDeckForm />
      </div>
    </dialog>
  );
}

/** FAQ accordion: one answer open at a time, all closed at first (as in the demo). */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3.5">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <div key={item.q} className="bg-white border border-[#E6E9E8] rounded-xl overflow-hidden">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`frac-faq-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="w-full px-5 sm:px-6 py-4 text-left flex justify-between items-center gap-4 font-semibold text-sm sm:text-[15px] text-[#22262c] hover:bg-[#FFF7EB]/60 transition-colors cursor-pointer"
              >
                <span>{i + 1}. {item.q}</span>
                <ChevronDown className={`w-4 h-4 text-[#F59A16] shrink-0 transition-transform duration-200 ${on ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={`frac-faq-${i}`} className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="px-5 sm:px-6 pb-5 text-sm text-[#4B5563] leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
