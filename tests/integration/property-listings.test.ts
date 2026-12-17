import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchProperties, transformBackendProperty, type BackendProperty } from '@/lib/api';
import { propertyAreas } from '@/lib/propertyAreas';
import { areaPath } from '@/lib/areaLinks';
import { apartmentTypeBucket } from '@/lib/utils';

const property: BackendProperty = {
  id: 42, wp_id: 100, title: 'Executive apartment in Powai',
  slug: 'executive-powai', source_uri: 'properties/executive-powai',
  city_name: 'Mumbai', neighborhood: 'Powai, Mumbai', price: 8500,
  bedrooms: 4, bathrooms: 3, guest_no: 8, is_featured: true,
  featured_image: 'uploads/powai.jpg', amenities: ['Wi-Fi'],
};

describe('backend listings to website data', () => {
  beforeEach(() => {
    vi.stubEnv('INTERNAL_API_URL', 'http://backend.test:8001');
    vi.stubEnv('NEXT_PUBLIC_API_URL', 'https://api.example.test');
    vi.stubEnv('NEXT_PUBLIC_CLOUDFRONT_URL', 'https://images.example.test');
    vi.stubEnv('CLOUDFRONT_DOMAIN', '');
  });

  it('fetches scoped listings, preserves source data and creates usable filters and links', async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({
      items: [property, { ...property, id: 43, neighborhood: 'powai' }],
      total: 2, page: 1, limit: 9, total_pages: 1,
    }));
    vi.stubGlobal('fetch', fetchMock);

    const result = await fetchProperties({ city_id: 7, include_children: true, limit: 9, sort_by: 'source_order' });
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.origin).toBe('http://backend.test:8001');
    expect(url.pathname).toBe('/api/properties');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      city_id: '7', include_children: 'true', limit: '9', sort_by: 'source_order',
    });
    const listing = transformBackendProperty(result.items[0]);
    expect(listing).toMatchObject({
      id: '42', href: '/properties/executive-powai/', pricePerNight: 8500,
      bedrooms: 4, maxGuests: 8, isSource: true,
      images: ['https://images.example.test/uploads/powai.jpg'],
    });
    expect(apartmentTypeBucket(listing)).toBe('4 BHK+');
    const areas = propertyAreas(result.items, 'Mumbai');
    expect(areas).toEqual(['Powai']);
    expect(areaPath('mumbai', areas[0])).toBe('/in/mumbai/powai/');
  });

  it('preserves missing source values without inventing listing details', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({
      items: [{ ...property, bedrooms: 0, guest_no: 0, featured_image: null, amenities: [] }],
      total: 1, page: 1, limit: 9, total_pages: 1,
    })));
    const result = await fetchProperties();
    const listing = transformBackendProperty(result.items[0]);
    expect(listing).toMatchObject({ bedrooms: 0, maxGuests: 0, images: [], amenities: [], rating: 0 });
    expect(apartmentTypeBucket(listing)).toBe('Studio');
  });

  it('keeps an empty API result empty', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({
      items: [], total: 0, page: 1, limit: 9, total_pages: 0,
    })));
    const result = await fetchProperties();
    expect(result.items.map(transformBackendProperty)).toEqual([]);
    expect(propertyAreas(result.items, 'Mumbai')).toEqual([]);
  });

  it('rejects backend failures instead of treating them as empty listings', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('Unavailable', { status: 503 })));
    await expect(fetchProperties()).rejects.toThrow('Failed to fetch properties from backend');
  });
});
