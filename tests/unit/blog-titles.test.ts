import { describe, expect, it } from 'vitest';
import { expandedBlogTitle } from '@/lib/blogTitles';
import { conciseTitle } from '@/lib/seoTitle';

describe('short blog titles', () => {
  it.each([
    ['juhu-beach', 'Juhu Beach by PAJASA', 'Juhu Beach, Mumbai | PAJASA Visitor Guide'],
    ['top-cafes-in-trichy', 'Top Cafes in Trichy by PAJASA', 'Best Cafes in Trichy | PAJASA Coffee and Cafe Guide'],
    ['long-term-service-apartments-in-bengaluru', 'Long Term Stays in Benagluru', 'Long-Term Service Apartments in Bengaluru | PAJASA'],
  ])('expands the title for %s within the title budget', (slug, previous, expected) => {
    expect(conciseTitle(expandedBlogTitle(slug, previous))).toBe(expected);
    expect(expected.length).toBeGreaterThanOrEqual(40);
    expect(expected.length).toBeLessThanOrEqual(60);
  });

  it('preserves a longer CMS title and short titles outside the report', () => {
    const title = 'Visiting Juhu Beach in Mumbai | PAJASA Travel Guide';
    expect(expandedBlogTitle('juhu-beach', title)).toBe(title);
    expect(expandedBlogTitle('another-blog', 'Short Article')).toBe('Short Article');
    expect(expandedBlogTitle('constructor', 'Short Article')).toBe('Short Article');
  });
});
