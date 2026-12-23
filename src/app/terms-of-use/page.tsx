import type { Metadata } from 'next';
import { withPageSeo } from '@/lib/pageSeo';
import { LegalPage } from '@/components/legal/LegalPage';
import { TERMS_OF_USE_HTML } from '@/data/legalPages';

// Same title and description as the original WordPress page
const baseMetadata: Metadata = {
  title: { absolute: 'Terms of Use - PAJASA Service Apartments' },
  description:
    'www.pajasaapartments.com owned and operated by PAJASA STAY SOLUTIONS PVT LTD, a company incorporated under the laws of India. Terms of use for the website.',
  alternates: { canonical: '/terms-of-use/' },
};
// Meta title/description can be changed in the dashboard (Pages → built-in pages); these are the defaults
export const generateMetadata = (): Promise<Metadata> => withPageSeo('terms-of-use', baseMetadata);

export default function TermsOfUsePage() {
  return <LegalPage title="Terms of Use" path="/terms-of-use/" html={TERMS_OF_USE_HTML} />;
}
