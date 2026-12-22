import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PropertyDetail } from '@/components/property/PropertyDetail';
import { fetchPropertyBySlug } from '@/lib/api';
import { SourceCanonical } from '@/lib/seo';
import { listingMetadata } from '@/lib/pageTitles';

interface PropertyDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function load(slug: string) {
  return fetchPropertyBySlug(slug).catch(() => null);
}

export async function generateMetadata({ params }: PropertyDetailPageProps): Promise<Metadata> {
  const prop = await load((await params).slug);
  if (!prop) return {};
  // Listings added in the new dashboard have no Yoast data: the original title template applies.
  // A title another page already uses gets a qualifier (see src/lib/pageTitles.ts).
  return listingMetadata(prop);
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const prop = await load(slug);
  if (!prop) notFound();
  // Migrated listings are an alias of their original URL, so the canonical points there.
  // New listings live only here and canonicalise to themselves.
  const ownPath = prop.source_uri ? `/${prop.source_uri.replace(/^\/+|\/+$/g, '')}/` : `/properties/${prop.slug || slug}/`;
  return (
    <>
      <SourceCanonical seo={prop.seo} path={ownPath} />
      {/* Rendered on the server for every listing, so crawlers see the full page, not a loader */}
      <PropertyDetail slug={slug} initial={prop} />
    </>
  );
}
