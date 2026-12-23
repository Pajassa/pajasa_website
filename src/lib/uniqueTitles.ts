// Keeps every page title on the site unique. Pure functions, so they are unit tested.
//
// Titles on this site come from three places, and they collide:
// - Yoast titles copied from WordPress, where editors pasted one title onto several listings
// - templates ("%%title%% By PAJASA") filled with a listing name that an area page also uses
// - generated type pages ("2 BHK Service Apartments in Powai, Mumbai | PAJASA")
// The first page of a group keeps its title; the others get a short qualifier that tells
// them apart (street, size), or "Option N" when nothing in the data does.

export interface TitledPage {
  /** Stable id of the page, e.g. "t:in/mumbai/powai" or "p:1056" */
  key: string;
  title: string;
  /** Lower keeps the plain title: city pages, then areas, then listings in site order */
  priority: number;
  /** Ways to tell this page apart, best first ("NM Joshi Marg", "800 sq ft") */
  hints?: (string | null | undefined)[];
}

export const normalizeTitle = (title: string) =>
  title.toLowerCase().replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// Titles of generated type pages (/in/mumbai/powai/2-bhk/) and the home page
const TYPE_PAGE_TITLE = /^(studio|1 rk|\d\+? bhk) serviced? (?:apartments|apts) in [^|]+, [^|]+?(?: \| pajasa)?( - page \d+)?$/;
const HOME_TITLE = 'pajasa apartments | service apartments in india & global hubs';

export const isReservedTitle = (title: string) => {
  const t = normalizeTitle(title);
  return t === HOME_TITLE || TYPE_PAGE_TITLE.test(t);
};

/** Puts the qualifier before the brand: "X By PAJASA" -> "X, NM Joshi Marg By PAJASA" */
export function addQualifier(title: string, qualifier: string): string {
  const m = title.match(/^(.*?)(\s*(?:\||-|–|\bby\b)\s*PAJASA\b.*)$/i);
  return m && m[1].trim() ? `${m[1].trim()}, ${qualifier}${m[2]}` : `${title} - ${qualifier}`;
}

export function uniqueTitles(
  pages: TitledPage[],
  reserved: (title: string) => boolean = isReservedTitle,
  qualify = addQualifier,
): Map<string, string> {
  const out = new Map<string, string>();
  const groups = new Map<string, TitledPage[]>();
  for (const page of pages) {
    const k = normalizeTitle(page.title);
    groups.set(k, [...(groups.get(k) || []), page]);
  }
  for (const [k, group] of groups) {
    group.sort((a, b) => a.priority - b.priority);
    const keeper = reserved(k) ? null : group[0];
    if (keeper) out.set(keeper.key, keeper.title);
    const changers = group.filter((p) => p !== keeper);
    if (!changers.length) continue;
    // One kind of hint for the whole group, used only when it separates every page in it
    const width = Math.max(0, ...changers.map((p) => p.hints?.length || 0));
    let hintIndex = -1;
    for (let i = 0; i < width && hintIndex < 0; i++) {
      const values = changers.map((p) => p.hints?.[i]?.trim() || '');
      // Different from each other and from the page that keeps the plain title
      const all = [...values, ...(keeper?.hints?.[i]?.trim() ? [keeper.hints[i]!.trim()] : [])];
      const distinct = new Set(all.map((v) => v.toLowerCase())).size === all.length;
      if (values.every((v, j) => v && !normalizeTitle(changers[j].title).includes(v.toLowerCase())) && distinct) hintIndex = i;
    }
    changers.forEach((p, i) => {
      const qualifier = hintIndex >= 0 ? p.hints![hintIndex]!.trim() : `Option ${i + (keeper ? 2 : 1)}`;
      out.set(p.key, qualify(p.title, qualifier));
    });
  }
  // A qualified title can still meet another page's title: number the later ones
  const seen = new Set<string>();
  for (const page of [...pages].sort((a, b) => a.priority - b.priority)) {
    let title = out.get(page.key)!;
    for (let n = 2; seen.has(normalizeTitle(title)); n++) title = qualify(out.get(page.key)!, `Option ${n}`);
    seen.add(normalizeTitle(title));
    out.set(page.key, title);
  }
  return out;
}

/** "NM Joshi Marg, Lower Parel, Mumbai" -> "NM Joshi Marg", when it says more than the title does */
export function streetHint(address: string | null | undefined, title: string): string | null {
  const street = address?.split(',')[0]?.trim() || '';
  if (street.length < 3 || street.length > 40 || /^\d+$/.test(street)) return null;
  // Says nothing new when the title already has its words ("Baner Pune", "Kopar Khairane")
  const words = (s: string): string[] => s.toLowerCase().match(/[a-z0-9]+/g) || [];
  const titleWords = words(title);
  const squashed = titleWords.join('');
  const streetWords = words(street);
  return squashed.includes(streetWords.join('')) || streetWords.every((w) => titleWords.includes(w)) ? null : street;
}

const LISTING_WORDS = /apartment|bhk|studio|suite|stay|room|villa|flat|home|house|residen|penthouse|\brk\b/i;

/**
 * WordPress copies of a listing renamed to a guest's name ("Koji Kudo", slug "...-new-york-2-2-2").
 * They are booking records, not listings, and must stay out of search.
 */
export function isGuestRecord(p: { title: string; slug?: string | null; source_uri?: string | null }): boolean {
  const path = (p.source_uri || p.slug || '').replace(/\/+$/, '');
  return /(?:-2)+$/.test(path) && !LISTING_WORDS.test(p.title);
}

export interface DescribedPage {
  key: string;
  description: string;
  /** Same order as titles: the lowest keeps the plain description */
  priority: number;
  /** The page's unique title, used to tell copies apart */
  title: string;
}

const MAX_DESCRIPTION = 160;

/** "X By PAJASA" / "X | PAJASA" -> "X" */
export const titleLabel = (title: string) =>
  title.replace(/\s*(?:\||-|–|\bby\b)\s*PAJASA\b.*$/i, '').trim() || title.trim();

/** Cuts at a word boundary so the description stays within what search results show */
export function clampDescription(text: string, max = MAX_DESCRIPTION): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), Math.floor(max / 2))).replace(/[\s,;:.–-]+$/, '')}…`;
}

/**
 * One meta description per page. The first page of a group keeps it; the others lead with
 * their own (already unique) title: "Ivy Suites, NM Joshi Marg: <shared description>".
 * Pages with no description are left out.
 */
export function uniqueDescriptions(pages: DescribedPage[]): Map<string, string> {
  const out = new Map<string, string>();
  const groups = new Map<string, DescribedPage[]>();
  for (const p of pages) {
    if (!p.description.trim()) continue;
    const k = normalizeTitle(p.description);
    groups.set(k, [...(groups.get(k) || []), p]);
  }
  for (const group of groups.values()) {
    group.sort((a, b) => a.priority - b.priority);
    group.forEach((p, i) => {
      out.set(p.key, i === 0 ? p.description : clampDescription(`${titleLabel(p.title)}: ${p.description.trim()}`));
    });
  }
  // Anything still shared (e.g. two labels that clamp the same way) gets numbered
  const seen = new Map<string, number>();
  for (const [key, d] of out) {
    const k = normalizeTitle(d);
    const n = (seen.get(k) || 0) + 1;
    seen.set(k, n);
    if (n > 1) out.set(key, `${clampDescription(d, MAX_DESCRIPTION - 12)} (Option ${n})`);
  }
  return out;
}
