import { describe, expect, it } from 'vitest';
import { conciseTitle, SEO_TITLE_LENGTH } from '@/lib/seoTitle';
import { uniqueTitles } from '@/lib/uniqueTitles';

describe('concise HTML titles', () => {
  it.each([
    ['Service Apartments | Service Apartments in Domlur, Bangalore | PAJASA', 'Service Apartments in Domlur, Bangalore | PAJASA'],
    ['Service Apartment | 3 BHK Service Apartments in Kundalahalli Bangalore | PAJASA', '3 BHK Service Apartments in Kundalahalli Bangalore | PAJASA'],
    ['Best Places to Visit in Pune | Tourist Attractions in Pune | PAJASA', 'Best Places to Visit in Pune | PAJASA'],
    ['Contact Us | PAJASA Apartments', 'Contact Us | PAJASA Apartments'],
  ])('shortens %s', (title, expected) => {
    expect(conciseTitle(title)).toBe(expected);
  });

  it('keeps area and pagination when removing the brand is enough', () => {
    const title = conciseTitle('2 BHK Service Apartments in Ejipura Koramangala, Bengaluru | PAJASA - Page 2');
    expect(title).toContain('Ejipura Koramangala');
    expect(title).toMatch(/ - Page 2$/);
    expect(title.length).toBeLessThanOrEqual(SEO_TITLE_LENGTH);
  });

  it('keeps an existing option number when the subject needs shortening', () => {
    const title = conciseTitle('Service Apartments in Cunningham Road near Bengaluru Cantonment Railway Station, Option 2 By PAJASA');
    expect(title).toMatch(/, Option 2$/);
    expect(title.length).toBeLessThanOrEqual(SEO_TITLE_LENGTH);
  });

  it('disambiguates properties that share a title after boilerplate removal', () => {
    const title = '1 BHK Service Apartments in Electronic City Bangalore';
    const pages = [
      { key: 'p:1', title, priority: 1 },
      { key: 'p:2', title: conciseTitle('Service Apartment | ' + title + ' | PAJASA'), priority: 2 },
    ];
    const titles = uniqueTitles(pages, undefined, conciseTitle);
    expect(titles.get('p:1')).toBe(title);
    expect(titles.get('p:2')).toMatch(/Option 2$/);
    expect(titles.get('p:2')!.length).toBeLessThanOrEqual(SEO_TITLE_LENGTH);
  });
});
