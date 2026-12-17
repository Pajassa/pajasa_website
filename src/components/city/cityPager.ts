// Pagination for the city landing designs. Shared by the server (first render)
// and the client (re-render after filtering), so it stays plain string output.
export const pageHref = (basePath: string, n: number, query = '') => (n === 1 ? basePath : `${basePath}page/${n}/`) + query;

export function visiblePageNumbers(page: number, totalPages: number): number[] {
  const count = Math.min(3, totalPages);
  const start = Math.max(1, Math.min(page - 1, totalPages - count + 1));
  return Array.from({ length: count }, (_, i) => start + i);
}

const btn = 'px-3 py-1.5 rounded-lg border text-xs font-bold';
const idle = `${btn} bg-white border-slate-200 text-[#3F3F3F] hover:text-[#e08a0b]`;
const active = `${btn} bg-[#F59A16] border-[#F59A16] text-[#3F3F3F]`;

/** `query` (e.g. "?type=2%20BHK") is kept on every page link. */
export function cityPagerHtml(basePath: string, page: number, totalPages: number, query = ''): string {
  if (totalPages <= 1) return '';
  const link = (n: number, label: string, extra = '') =>
    `<a href="${pageHref(basePath, n, query)}" data-page="${n}"${extra}>${label}</a>`;
  const parts: string[] = [];
  for (const n of visiblePageNumbers(page, totalPages)) {
    parts.push(link(n, String(n), n === page ? ` aria-current="page" class="${active}"` : ` class="${idle}"`));
  }
  return `<nav aria-label="Pagination" class="flex flex-nowrap items-center justify-center gap-2">${parts.join('')}</nav>`;
}
