import type { Metadata } from 'next';
import { withPageSeo } from '@/lib/pageSeo';

// page.tsx is a client component, so its metadata lives here.
const baseMetadata: Metadata = {
  title: 'Corporate Housing Program | PAJASA Service Apartments',
  description:
    'Enterprise serviced housing for companies: furnished apartments for project teams, relocations and long stays across India, with GST invoices and one billing point.',
  alternates: { canonical: '/corporate/' },
};
// Meta title/description can be changed in the dashboard (Pages → built-in pages); these are the defaults
export const generateMetadata = (): Promise<Metadata> => withPageSeo('corporate', baseMetadata);

export default function CorporateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
