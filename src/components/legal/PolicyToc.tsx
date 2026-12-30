'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, Printer } from 'lucide-react';

/** Sticky table of contents that highlights the section in view, plus print and back-to-top buttons. */
export function PolicyToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const onScroll = () => setShowTop(window.scrollY > 350);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [items]);

  return (
    <>
      <div className="bg-white border border-[#E8E8E8] rounded-2xl p-5 shadow-sm">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-3 px-2">Table of Contents</p>
        <nav aria-label="Table of contents">
          <ol className="space-y-0.5 text-[13.5px]">
            {items.map(({ id, title }, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setActive(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={`block px-3 py-2 rounded-r-lg border-l-[3px] transition-colors ${
                    active === id
                      ? 'border-[#F59A16] bg-[#FFF7EB] text-[#3F3F3F] font-semibold'
                      : 'border-transparent text-[#555555] hover:text-[#D67800]'
                  }`}
                >
                  {i + 1}. {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <button
          type="button"
          onClick={() => window.print()}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#1F2937] text-sm font-medium transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
          Print / Save PDF
        </button>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        title="Back to top"
        className={`print:hidden fixed bottom-24 right-6 z-40 p-3 rounded-full bg-[#F59A16] hover:bg-[#E08905] text-[#1E3A4C] shadow-lg transition-opacity duration-300 cursor-pointer ${
          showTop ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </>
  );
}
