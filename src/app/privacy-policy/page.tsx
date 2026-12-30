import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { withPageSeo } from '@/lib/pageSeo';
import { PolicyContactCard, PolicyLayout, link, p, strong, type PolicySection } from '@/components/legal/PolicyLayout';

const PATH = '/privacy-policy/';

const baseMetadata: Metadata = {
  title: { absolute: 'Privacy Policy | PAJASA Service Apartments' },
  description:
    'How PAJASA Service Apartments collects, uses, shares and protects guest information, including booking, ID verification, payment and website data, and your rights.',
  alternates: { canonical: PATH },
};
// Meta title/description can be changed in the dashboard (Pages → built-in pages); these are the defaults
export const generateMetadata = (): Promise<Metadata> => withPageSeo('privacy-policy', baseMetadata);

const S = ({ children }: { children: ReactNode }) => <strong className={strong}>{children}</strong>;
const List = ({ children }: { children: ReactNode }) => <ul className={`list-disc pl-6 space-y-2.5 marker:text-[#F59A16] ${p}`}>{children}</ul>;

const SECTIONS: PolicySection[] = [
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    body: (
      <>
        <p className={p}>We may collect the following types of information depending on how you interact with us:</p>
        <List>
          <li><S>Personal &amp; Contact Information:</S> Full name, email address, phone number, company name (for corporate bookings), and billing address.</li>
          <li><S>Booking &amp; Stay Details:</S> Check-in and check-out dates, preferred city or location, number of guests, apartment preferences, and special requests.</li>
          <li><S>Guest Verification &amp; Compliance Data:</S> Government-issued photo identification (such as Aadhaar, Passport, or Driving License) and visa/C-Form details for foreign nationals, collected at or prior to check-in as typically required under local hospitality and police verification regulations in India.</li>
          <li><S>Payment Information:</S> Transaction details and billing references processed through secure third-party payment gateways. We generally do not store full credit/debit card numbers, CVVs, or UPI PINs on our servers.</li>
          <li><S>Technical &amp; Usage Data:</S> IP address, browser type, device information, pages visited, referring URL, and approximate location collected automatically via cookies and analytics tools.</li>
        </List>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    body: (
      <>
        <p className={p}>We use the information we collect to:</p>
        <List>
          <li>Respond to inquiries, share apartment availability, and provide customized quotes.</li>
          <li>Process, confirm, and manage short-term and long-term apartment bookings.</li>
          <li>Coordinate check-in, housekeeping, maintenance, and guest support services.</li>
          <li>Comply with statutory record-keeping, taxation, and local guest verification requirements.</li>
          <li>Process payments, send invoices, and handle refunds or security deposits.</li>
          <li>Improve our website functionality, user experience, and service offerings.</li>
          <li>Communicate important updates regarding your stay, policy changes, or promotional offers (where you have opted in).</li>
        </List>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Sharing of Information',
    body: (
      <>
        <p className={p}>We do not sell or rent your personal information to third parties. We may share your data only in the following limited circumstances:</p>
        <List>
          <li><S>Property Partners &amp; On-Site Staff:</S> Authorized apartment owners, caretakers, and hospitality staff strictly as needed to fulfill your stay and provide support.</li>
          <li><S>Service Providers:</S> Trusted third-party vendors such as payment gateways, CRM/booking platforms, cloud hosting providers, and communication tools (e.g., email/WhatsApp/SMS gateways).</li>
          <li><S>Corporate Employers / Travel Managers:</S> If your booking is arranged or paid for by your employer, basic stay confirmations and invoicing details may be shared with your organization.</li>
          <li><S>Legal &amp; Regulatory Authorities:</S> When required by law, court order, or government/police verification mandates.</li>
        </List>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and Analytics',
    body: (
      <p className={p}>
        Our website uses cookies and similar tracking technologies (such as Google Analytics) to understand visitor traffic, remember your preferences, and enhance site performance. You can choose to disable or clear cookies through your browser settings; however, doing so may affect certain features of the website.
      </p>
    ),
  },
  {
    id: 'data-security',
    title: 'Data Security',
    body: (
      <p className={p}>
        We implement reasonable administrative, technical, and physical safeguards—such as SSL/HTTPS encryption, restricted staff access, and secure cloud storage—to protect your personal information from unauthorized access, loss, misuse, or disclosure. While we strive to protect your data, no method of online transmission or electronic storage is completely immune to risk.
      </p>
    ),
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    body: (
      <p className={p}>
        We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, manage your ongoing relationship with us, and comply with applicable tax, accounting, and legal retention requirements (typically several years for booking and invoice records).
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    body: (
      <>
        <p className={p}>
          Depending on applicable data protection laws (including India’s Digital Personal Data Protection Act, where applicable), you may have the right to:
        </p>
        <List>
          <li>Request access to the personal information we hold about you.</li>
          <li>Ask for corrections or updates to inaccurate or incomplete details.</li>
          <li>Withdraw consent for marketing communications at any time.</li>
          <li>Request deletion of your personal data, subject to legal or regulatory retention obligations.</li>
        </List>
        <p className={p}>To exercise any of these rights, please reach out to us using the contact details below.</p>
      </>
    ),
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links',
    body: (
      <p className={p}>
        Our website may include links to external sites (such as Google Maps, social media pages, or payment portals). We are not responsible for the privacy practices or content of those third-party websites and encourage you to review their respective privacy policies.
      </p>
    ),
  },
  {
    id: 'childrens-privacy',
    title: 'Children’s Privacy',
    body: (
      <p className={p}>
        Our booking services are intended for adults (18 years and older). We do not knowingly collect personal information directly from children without the consent of a parent or legal guardian accompanying them during a stay.
      </p>
    ),
  },
  {
    id: 'updates',
    title: 'Updates to This Policy',
    body: (
      <p className={p}>
        We may update this Privacy Policy periodically to reflect changes in our services, legal obligations, or website practices. Any updates will be posted on this page with a revised “Last updated” date.
      </p>
    ),
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    body: (
      <>
        <p className={p}>If you have any questions, concerns, or requests regarding this Privacy Policy or how your information is handled, please contact us at:</p>
        <PolicyContactCard />
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy & Guest Data Protection"
      path={PATH}
      subtitle={
        <>
          PAJASA Service Apartments (“PAJASA,” “we,” “our,” or “us”) respects your privacy and is committed to protecting the personal information you share with us when you visit <S>pajasaapartments.com</S>, inquire about serviced apartments, or book a stay with us.
        </>
      }
      updated="December 29, 2026"
      intro={
        <>
          By accessing our website or using our services, you agree to the practices described in this Privacy Policy. If you have any questions about how your data is handled, please reach out to us using the contact details in{' '}
          <a href="#contact-us" className={link}>Section 11</a>.
        </>
      }
      sections={SECTIONS}
    />
  );
}
