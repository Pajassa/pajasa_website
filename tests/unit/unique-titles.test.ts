import { describe, expect, it } from 'vitest';
import { addQualifier, isGuestRecord, isReservedTitle, streetHint, uniqueDescriptions, uniqueTitles } from '@/lib/uniqueTitles';

describe('unique page titles', () => {
  it('keeps unique titles as they are', () => {
    const out = uniqueTitles([
      { key: 'a', title: 'Service Apartments in Powai Mumbai By PAJASA', priority: 0 },
      { key: 'b', title: '2 BHK Service Apartments in Lower Parel Mumbai By PAJASA', priority: 10 },
    ]);
    expect(out.get('a')).toBe('Service Apartments in Powai Mumbai By PAJASA');
    expect(out.get('b')).toBe('2 BHK Service Apartments in Lower Parel Mumbai By PAJASA');
  });

  it('lets the area page keep a title a listing also uses', () => {
    const out = uniqueTitles([
      { key: 'p:1', title: 'Service Apartments in Cunningham Road Bangalore By PAJASA', priority: 10, hints: ['Vasanth Nagar'] },
      { key: 't:in/bengaluru/cunningham-road', title: 'Service Apartments in Cunningham Road Bangalore By PAJASA', priority: 1 },
    ]);
    expect(out.get('t:in/bengaluru/cunningham-road')).toBe('Service Apartments in Cunningham Road Bangalore By PAJASA');
    expect(out.get('p:1')).toBe('Service Apartments in Cunningham Road Bangalore, Vasanth Nagar By PAJASA');
  });

  it('uses a hint only when it tells every page apart, else numbers them', () => {
    const title = '2 BHK Service Apartments in Lower Parel Mumbai By PAJASA';
    const out = uniqueTitles([
      { key: '1', title, priority: 10, hints: ['NM Joshi Marg', '800 sq ft'] },
      { key: '2', title, priority: 11, hints: ['NM Joshi Marg', '950 sq ft'] },
      { key: '3', title, priority: 12, hints: ['Senapati Bapat Marg', '1100 sq ft'] },
    ]);
    expect(out.get('1')).toBe(title);
    expect(out.get('2')).toBe('2 BHK Service Apartments in Lower Parel Mumbai, 950 sq ft By PAJASA');
    expect(out.get('3')).toBe('2 BHK Service Apartments in Lower Parel Mumbai, 1100 sq ft By PAJASA');

    const numbered = uniqueTitles([
      { key: '1', title: 'Koji Kudo By PAJASA', priority: 1 },
      { key: '2', title: 'Koji Kudo By PAJASA', priority: 2 },
    ]);
    expect(numbered.get('2')).toBe('Koji Kudo, Option 2 By PAJASA');
  });

  it('never lets a listing take a generated type page title', () => {
    const title = '2 BHK Service Apartments in Powai, Mumbai | PAJASA';
    expect(isReservedTitle(title)).toBe(true);
    expect(isReservedTitle('4+ BHK Service Apartments in Viman Nagar, Pune | PAJASA - Page 2')).toBe(true);
    expect(isReservedTitle('2 BHK Serviced Apartments IIT Powai | PAJASA')).toBe(false);
    const out = uniqueTitles([{ key: 'p', title, priority: 10, hints: ['Hiranandani Gardens'] }]);
    expect(out.get('p')).toBe('2 BHK Service Apartments in Powai, Mumbai, Hiranandani Gardens | PAJASA');
  });

  it('every output title is unique', () => {
    const pages = Array.from({ length: 6 }, (_, i) => ({ key: String(i), title: i < 3 ? 'A By PAJASA' : 'A, Option 2 By PAJASA', priority: i }));
    const titles = [...uniqueTitles(pages).values()].map((t) => t.toLowerCase());
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('puts the qualifier before the brand', () => {
    expect(addQualifier('Service Apartments in Calicut by PAJASA', 'Mavoor Road')).toBe('Service Apartments in Calicut, Mavoor Road by PAJASA');
    expect(addQualifier('Plain title', 'X')).toBe('Plain title - X');
  });

  it('takes the street from the address only when the title lacks it', () => {
    expect(streetHint('NM Joshi Marg, Lower Parel, Mumbai', '2 BHK in Lower Parel')).toBe('NM Joshi Marg');
    expect(streetHint('Lower Parel, Mumbai', '2 BHK in Lower Parel')).toBeNull();
    expect(streetHint(null, 'x')).toBeNull();
    expect(streetHint('Baner Pune, Maharashtra', '3 BHK Service Apartments in Baner, Pune | PAJASA')).toBeNull();
    expect(streetHint('Kopar Khairane, Navi Mumbai', '2 BHK in Koparkhairane | PAJASA')).toBeNull();
  });
});

describe('guest records', () => {
  it('flags copies of a listing renamed to a guest', () => {
    expect(isGuestRecord({ title: 'Koji Kudo', slug: '2-bhk-service-apartments-in-west-village-new-york-2-2-2' })).toBe(true);
    expect(isGuestRecord({ title: '3 BHK Serviced Apartments Worli', slug: '3-bhk-serviced-apartments-worli-2' })).toBe(false);
    expect(isGuestRecord({ title: 'Koji Kudo', slug: 'koji-kudo' })).toBe(false);
  });
});

describe('unique meta descriptions', () => {
  it('lets the first page keep a shared description and prefixes the rest with their title', () => {
    const d = 'Service Apartments in Malad East Mumbai has huge rooms with great amenities';
    const out = uniqueDescriptions([
      { key: 'p:2', description: d, priority: 11, title: 'Service Apartments in Malad East Mumbai, Option 2 By PAJASA' },
      { key: 'p:1', description: d, priority: 10, title: 'Service Apartments in Malad East Mumbai By PAJASA' },
    ]);
    expect(out.get('p:1')).toBe(d);
    expect(out.get('p:2')).toBe(`Service Apartments in Malad East Mumbai, Option 2: ${d}`);
  });

  it('keeps every description unique and within 160 characters', () => {
    const d = 'x '.repeat(120).trim();
    const out = uniqueDescriptions(
      Array.from({ length: 5 }, (_, i) => ({ key: String(i), description: d, priority: i, title: `Page ${i} By PAJASA` })),
    );
    const values = [...out.values()];
    expect(new Set(values).size).toBe(5);
    values.slice(1).forEach((v) => expect(v.length).toBeLessThanOrEqual(160));
  });

  it('skips empty descriptions', () => {
    expect(uniqueDescriptions([{ key: 'a', description: '', priority: 0, title: 'A' }]).size).toBe(0);
  });
});
