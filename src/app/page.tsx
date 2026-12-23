import type { Metadata } from 'next';
import { withPageSeo } from '@/lib/pageSeo';
import { preload } from 'react-dom';
import { HeroSection } from '@/components/home/HeroSection';
import { AmenitiesStrip } from '@/components/home/AmenitiesStrip';
import { WhyChooseAndCalc } from '@/components/home/WhyChooseAndCalc';
import { TrendingDestinations } from '@/components/home/TrendingDestinations';
import { ExploreTopCities } from '@/components/home/ExploreTopCities';
import { WhyEnterprisesChooseUs } from '@/components/home/WhyEnterprisesChooseUs';
import { ClientLogos } from '@/components/home/ClientLogos';
import { MediaFootprint } from '@/components/home/MediaFootprint';
import { BlogSection } from '@/components/home/BlogSection';
import { FaqSection } from '@/components/home/FaqSection';
import { SeoArticles } from '@/components/home/SeoArticles';

// Title and description carried over from the original WordPress (Yoast) home page
const baseMetadata: Metadata = {
  title: { absolute: 'Service Apartments for Corporate by PAJASA' },
  description:
    'Service Apartment By PAJASA offers a unique stay experience with attentive care and high-level safety measures.',
  alternates: { canonical: '/' },
};
// Meta title/description can be changed in the dashboard (Pages → built-in pages); these are the defaults
export const generateMetadata = (): Promise<Metadata> => withPageSeo('', baseMetadata);

export default function HomePage() {
  preload('/images/hero-service-apartment-mobile.webp', {
    as: 'image',
    fetchPriority: 'high',
    imageSrcSet: '/images/hero-service-apartment-mobile.webp 828w, /images/hero-service-apartment.webp 1280w',
    imageSizes: '100vw',
  });
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF8] overflow-x-hidden">
      <HeroSection />
      <WhyEnterprisesChooseUs />
      <TrendingDestinations />
      <ExploreTopCities />
      <WhyChooseAndCalc />
      <AmenitiesStrip />
      <ClientLogos />
      <MediaFootprint />
      <BlogSection />
      <SeoArticles />
      <FaqSection />
    </div>
  );
}

