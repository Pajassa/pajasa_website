import type { Metadata } from 'next';

// page.tsx is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Corporate Housing Program | PAJASA Service Apartments',
  description:
    'Enterprise serviced housing for companies: furnished apartments for project teams, relocations and long stays across India, with GST invoices and one billing point.',
  alternates: { canonical: '/corporate/' },
};

export default function CorporateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
