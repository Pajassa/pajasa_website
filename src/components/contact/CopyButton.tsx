'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { CheckCircle2 } from 'lucide-react';

/** Copies `value` to the clipboard and shows a short toast with `message`. */
export function CopyButton({
  value,
  message,
  className,
  title,
  ariaLabel,
  children,
}: {
  value: string;
  message: string;
  className?: string;
  title?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setToast(message);
    } catch {
      setToast(`Copy failed. ${value}`);
    }
  };

  return (
    <>
      <button type="button" onClick={copy} className={className} title={title} aria-label={ariaLabel}>
        {children}
      </button>
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-xl bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
          {toast}
        </div>
      )}
    </>
  );
}
