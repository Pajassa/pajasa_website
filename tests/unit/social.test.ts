import type { Metadata } from 'next';
import { describe, expect, it } from 'vitest';
import { SITE_DESCRIPTION, pickShareImage, withSocial } from '@/lib/social';
import { sourceMetadata } from '@/lib/seo';

const CDN = 'https://dcdza1qr0mu11.cloudfront.net/uploads/a.webp';
const LEGACY = 'https://www.pajasaapartments.com/wp-content/uploads/2019/09/old.jpeg';
const og = (m: Metadata) => m.openGraph as Record<string, unknown>;
const tw = (m: Metadata) => m.twitter as Record<string, unknown>;

describe('share image fallback', () => {
  it('prefers the social image set for the page', () => {
    expect(pickShareImage(CDN, ['https://x/own.jpg'], 'Alt').url).toBe(CDN);
  });
  it('prefers the page picture over an old WordPress upload', () => {
    expect(pickShareImage(LEGACY, [null, CDN], 'Alt').url).toBe(CDN);
  });
  it('keeps the old WordPress upload when the page has no picture', () => {
    expect(pickShareImage(LEGACY, [], 'Alt').url).toBe(LEGACY);
  });
  it('falls back to the 1200x630 site image', () => {
    const img = pickShareImage(null, [null, ''], 'Alt');
    expect(img.url).toMatch(/\/images\/og-default\.jpg$/);
    expect([img.width, img.height]).toEqual([1200, 630]);
  });
});

describe('withSocial', () => {
  it('fills Open Graph and X tags from the meta title and description', () => {
    const m = withSocial({ title: { absolute: 'Service Apartments in Pune | PAJASA' }, description: 'Furnished stays.' }, { path: '/in/pune' });
    expect(og(m)).toMatchObject({ title: 'Service Apartments in Pune | PAJASA', description: 'Furnished stays.', siteName: 'PAJASA Service Apartments', type: 'website' });
    expect(og(m).url).toMatch(/\/in\/pune\/$/);
    expect(tw(m)).toMatchObject({ card: 'summary_large_image', site: '@pajasaapartment', title: 'Service Apartments in Pune | PAJASA', description: 'Furnished stays.' });
    expect(tw(m).images).toEqual(og(m).images);
  });
  it('uses the social title, description and image set in the dashboard', () => {
    const m = withSocial({ title: 'Meta', description: 'Meta desc', openGraph: { images: ['https://x/coded.jpg'] } },
      { seo: { open_graph_title: 'Share me', open_graph_description: 'Social desc', open_graph_image: CDN } });
    expect(og(m)).toMatchObject({ title: 'Share me', description: 'Social desc', images: [{ url: CDN }] });
    expect(tw(m)).toMatchObject({ title: 'Share me', description: 'Social desc' });
  });
  it('never leaves the description empty', () => {
    expect(og(withSocial({ title: 'X', description: null })).description).toBe(SITE_DESCRIPTION);
  });
  it('keeps values the page set itself', () => {
    const m = withSocial({ title: 'T', openGraph: { type: 'article', url: 'https://example.com/a/' } as Metadata['openGraph'] });
    expect(og(m)).toMatchObject({ type: 'article', url: 'https://example.com/a/' });
  });
});

describe('sourceMetadata social tags', () => {
  it('uses the listing photo instead of the imported WordPress image', () => {
    const m = sourceMetadata({ open_graph_image: LEGACY }, { kind: 'post', name: 'Flat' }, 'Flat By PAJASA', 'Nice flat', { images: [CDN] });
    expect(og(m).images).toEqual([{ url: CDN, alt: 'Flat By PAJASA' }]);
    expect(tw(m).title).toBe('Flat By PAJASA');
  });
});
