import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { TERMS_AND_CONDITIONS_HTML } from '@/data/legalPages';

// Same title as the original WordPress page
export const metadata: Metadata = {
  title: { absolute: 'Terms and Conditions - PAJASA Service Apartments' },
  description:
    'PAJASA Apartments booking, cancellation, refund and privacy terms: short and long stay cancellation rules, payments, and how we collect and use your information.',
  alternates: { canonical: '/terms-and-conditions/' },
};

export default function TermsAndConditionsPage() {
  return <LegalPage title="Terms and Conditions" path="/terms-and-conditions/" html={TERMS_AND_CONDITIONS_HTML} />;
}
