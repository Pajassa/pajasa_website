import { describe, expect, it } from 'vitest';
import { apartmentTypeBucket } from '@/lib/utils';
import { areaPath, areaSlug } from '@/lib/areaLinks';
import { areaDisplayName } from '@/lib/propertyAreas';
import { cityPagerHtml, pageHref, visiblePageNumbers } from '@/components/city/cityPager';

describe('apartment filter buckets', () => {
  it.each([
    [0, 'Serviced apartment', 'Studio'],
    [1, 'Studio apartment', 'Studio'],
    [1, '1RK in Powai', '1 RK'],
    [2, 'Executive apartment', '2 BHK'],
    [4, 'Family apartment', '4 BHK+'],
    [6, 'Large apartment', '4 BHK+'],
  ])('classifies %i bedrooms / %s as %s', (bedrooms, title, expected) => {
    expect(apartmentTypeBucket({ bedrooms, title })).toBe(expected);
  });
});

describe('area links', () => {
  it.each([
    ['mumbai', 'Bandra Kurla Complex (BKC)', '/in/mumbai/bkc/'],
    ['mumbai', 'Hiranandani Gardens', '/in/mumbai/powai/'],
    ['pune', 'Hinjawadi', '/in/pune/hinjewadi/'],
    ['mumbai', 'New Area', '/in/mumbai/new-area/'],
  ])('resolves %s / %s', (city, area, expected) => {
    expect(areaPath(city, area)).toBe(expected);
  });
  it('normalizes accents, punctuation and ampersands', () => {
    expect(areaSlug('  Café & Business Park! ')).toBe('cafe-and-business-park');
  });
  it('removes only a trailing city name', () => {
    expect(areaDisplayName(' Powai, Mumbai ', 'Mumbai')).toBe('Powai');
    expect(areaDisplayName('Mumbai Central', 'Mumbai')).toBe('Mumbai Central');
  });
});

describe('city pagination', () => {
  it.each([
    [1, 1, [1]], [1, 5, [1, 2, 3]], [3, 5, [2, 3, 4]], [5, 5, [3, 4, 5]],
  ])('keeps page %i of %i within bounds', (page, total, expected) => {
    expect(visiblePageNumbers(page, total)).toEqual(expected);
  });
  it('uses the canonical base URL for page one', () => {
    expect(pageHref('/in/mumbai/', 1)).toBe('/in/mumbai/');
    expect(pageHref('/in/mumbai/', 2)).toBe('/in/mumbai/page/2/');
  });
  it('hides single-page pagination and marks the current page', () => {
    expect(cityPagerHtml('/in/mumbai/', 1, 1)).toBe('');
    const html = cityPagerHtml('/in/mumbai/', 2, 3);
    expect(html).toContain('href="/in/mumbai/page/2/" data-page="2" aria-current="page"');
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
  });
});
