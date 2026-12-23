export const SEO_TITLE_LENGTH = 60;
const BRAND = /\s*(?:[|–-]\s*|\bby\s+)PAJASA(?: Service Apartments)?$/i;
const PAGE = /\s*(?:[-–|]\s*)?\bPage \d+(?: of \d+)?$/i;

/** Shorten HTML titles while keeping pagination and listing qualifiers visible. */
export function conciseTitle(title: string, qualifier?: string): string {
  const page = title.match(PAGE)?.[0].trim().replace(/^[-–|]\s*/, '');
  const withoutPage = page ? title.replace(PAGE, '').trim() : title.trim();
  const brand = withoutPage.match(BRAND)?.[0];
  let subject = withoutPage.replace(BRAND, '').trim();
  subject = subject.replace(
    /^Serviced? Apartments?\s*\|\s*(?=.*\bserviced? apartments?\b)/i, '',
  );
  const pageSuffix = page ? ` - ${page}` : '';
  const option = subject.match(/(?:,| -)?\s+Option \d+$/i)?.[0];
  const detail = qualifier ? `, ${qualifier}` : '';
  const suffix = detail + pageSuffix;
  if (!brand && !qualifier && subject === withoutPage && title.length <= SEO_TITLE_LENGTH) return title;
  if (subject.length + suffix.length + (brand?.length ?? 0) <= SEO_TITLE_LENGTH) {
    return subject + detail + (brand || '') + pageSuffix;
  }

  const available = SEO_TITLE_LENGTH - suffix.length;
  // Long alternative phrases in imported titles often repeat the same topic.
  const primary = subject.split(/\s*\|\s*/)[0];
  if (primary !== subject && primary.length <= available) {
    const branded = primary + (brand || '') + suffix;
    return branded.length <= SEO_TITLE_LENGTH && !qualifier ? branded : primary + suffix;
  }
  if (subject.length > available) {
    subject = subject.replace(/\bServiced? Apartments?\b/gi, text => text.replace(/Apartments?/i, 'Apts'));
  }
  if (subject.length <= available) return subject + suffix;
  // Imported listings can already have an option number in the title.
  const retainedOption = option && !qualifier ? option : '';
  const cut = subject.slice(0, available - retainedOption.length - 1).replace(/[\uD800-\uDBFF]$/, '');
  const words = cut.match(/^.*(?=\s)/)?.[0] || cut;
  return words.replace(/[\s,|–-]+$/, '') + '…' + retainedOption + suffix;
}
