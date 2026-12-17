import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { TERMS_OF_USE_HTML } from '@/data/legalPages';

// Same title and description as the original WordPress page
export const metadata: Metadata = {
  title: { absolute: 'Terms of Use - PAJASA Service Apartments' },
  description:
    'www.pajasaapartments.com owned and operated by PAJASA STAY SOLUTIONS PVT LTD, a company incorporated under the laws of India. Terms of use for the website.',
  alternates: { canonical: '/terms-of-use/' },
};

export default function TermsOfUsePage() {
  return <LegalPage title="Terms of Use" path="/terms-of-use/" html={TERMS_OF_USE_HTML} />;
}
