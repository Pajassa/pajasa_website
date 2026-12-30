import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { CalendarDays, BedDouble, Users, Star, FileText, Info } from 'lucide-react';
import { withPageSeo } from '@/lib/pageSeo';
import { EMAIL, PHONE, PHONE_HREF, PolicyContactCard, PolicyLayout, link, p, strong, type PolicySection } from '@/components/legal/PolicyLayout';

const PATH = '/cancellation-policy/';

const baseMetadata: Metadata = {
  title: { absolute: 'Cancellation Policy | PAJASA Service Apartments' },
  description:
    'How to cancel or change a PAJASA Service Apartments booking: cancellation charges for short, long, group and advance bookings, no-shows, refunds and timelines.',
  alternates: { canonical: PATH },
};
// Meta title/description can be changed in the dashboard (Pages → built-in pages); these are the defaults
export const generateMetadata = (): Promise<Metadata> => withPageSeo('cancellation-policy', baseMetadata);

// Short Stay rows follow the terms on /terms-and-conditions/ (the draft still had placeholders there)
const TERMS: { icon: typeof CalendarDays; name: string; note?: string; rows: [string, string][] }[] = [
  {
    icon: CalendarDays,
    name: 'Short Stay',
    note: '(1–7 nights)',
    rows: [
      ['Free Cancellation', 'Up to 48 hours before check-in'],
      ['Cancellation within 48 hours', 'One night’s charge deducted as cancellation fee'],
      ['No-show', '100% of first night’s charge forfeited'],
      ['Early Checkout (24 hours’ notice)', 'Remaining nights refunded with a 1-night penalty'],
    ],
  },
  {
    icon: BedDouble,
    name: 'Long Stay',
    note: '(8–30 nights)',
    rows: [
      ['Free Cancellation', 'Up to 7 days before check-in'],
      ['Cancellation within 7 days', '50% of one week’s rent charged'],
      ['No-show', 'One week’s rent deducted'],
      ['Early Checkout (7 days’ notice)', 'Remaining rent refunded after deducting 1 week’s rent'],
      ['Early Checkout (less than 7 days’ notice)', '50% charge on unused days'],
    ],
  },
  {
    icon: Users,
    name: 'Group Bookings',
    note: '(3+ units / 5+ guests)',
    rows: [
      ['Free Cancellation', 'Up to 14 days before check-in'],
      ['Cancellation within 14 days', '25% of total booking amount charged'],
      ['Cancellation within 7 days', '50% of total booking amount charged'],
      ['No-show', '100% of booking amount charged'],
      ['Partial Cancellation / Room Reduction', 'Request at least 10 days before check-in; otherwise, original booking amount charged'],
    ],
  },
  {
    icon: Star,
    name: 'One-Month Advance',
    note: 'Booking',
    rows: [
      ['Advance Payment', 'Advance payment required for bookings confirmed one month in advance'],
      ['Cancellation', 'Minimum 25% of advance amount deducted; remaining balance refunded'],
      ['Applicability', 'Applicable to individual and group bookings'],
    ],
  },
  {
    icon: FileText,
    name: 'General Terms',
    rows: [
      ['Refund Processing', 'Within 7–10 working days'],
      ['Peak Season Bookings', 'Stricter cancellation terms may apply during festivals, peak seasons and events'],
      ['Booking Modifications', 'Subject to availability and may incur a rate difference'],
    ],
  },
];

function TermsTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-[#EFEAE0]">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-[#FAF6EE] border-b border-[#EFEAE0]">
            <th scope="col" className="py-3.5 px-4 font-bold text-[#1A1A1A] whitespace-nowrap">Booking Category</th>
            <th scope="col" className="py-3.5 px-4 font-bold text-[#1A1A1A] whitespace-nowrap">When / What</th>
            <th scope="col" className="py-3.5 px-4 font-bold text-[#1A1A1A] whitespace-nowrap">Charge / Refund</th>
          </tr>
        </thead>
        {TERMS.map(({ icon: Icon, name, note, rows }) => (
          <tbody key={name} className="divide-y divide-[#EFEAE0] border-t-2 border-[#EFEAE0] first-of-type:border-t-0">
            {rows.map(([when, outcome], i) => (
              <tr key={when}>
                {i === 0 && (
                  <th scope="rowgroup" rowSpan={rows.length} className="py-4 px-4 align-middle border-r border-[#EFEAE0] bg-[#FDFBF7] whitespace-nowrap font-normal">
                    <div className="flex items-center gap-3">
                      <Icon className="w-6 h-6 text-[#D67800] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                      <div>
                        <div className="font-bold text-[#1A1A1A] leading-snug">{name}</div>
                        {note && <div className="text-xs font-medium text-[#6B7280]">{note}</div>}
                      </div>
                    </div>
                  </th>
                )}
                <td className="py-3 px-4 font-medium text-[#1A1A1A]">{when}</td>
                <td className="py-3 px-4 text-[#4A4A4A]">{outcome}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

const S = ({ children }: { children: ReactNode }) => <strong className={strong}>{children}</strong>;

const SECTIONS: PolicySection[] = [
  {
    id: 'overview',
    title: 'Overview',
    body: (
      <>
        <p className={p}>
          This Cancellation Policy applies to all bookings made with <S>PAJASA Service Apartments</S> (operated by <S>PAJASA Stay Solutions Pvt Ltd.</S>), whether booked directly through our website, by phone, WhatsApp, or email.
        </p>
        <p className={p}>
          This policy forms part of our <Link href="/terms-and-conditions/" className={link}>Terms &amp; Conditions</Link>. If your booking confirmation displays different cancellation terms for a specific apartment, promotional offer, or corporate agreement, the terms stated in your booking confirmation take precedence.
        </p>
      </>
    ),
  },
  {
    id: 'how-to-cancel',
    title: 'How to Cancel',
    body: (
      <>
        <p className={p}>
          To cancel a booking, please contact us by phone, WhatsApp, or email and share your <S>full name</S>, <S>booking reference number</S>, <S>apartment name/city</S>, and <S>scheduled check-in and check-out dates</S>:
        </p>
        <ul className={`list-disc pl-6 space-y-2 marker:text-[#F59A16] ${p}`}>
          <li><S>Phone / WhatsApp:</S> <a href={PHONE_HREF} className={link}>{PHONE}</a></li>
          <li><S>Email:</S> <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a></li>
        </ul>
        <p className={p}>
          A cancellation takes effect upon our receipt of your request and is final once confirmed by us in writing. All cancellation timings are measured against our standard <S>2:00 PM IST</S> check-in time on the scheduled arrival date.
        </p>
      </>
    ),
  },
  {
    id: 'booking-cancellation-terms',
    title: 'Booking Cancellation Terms',
    body: (
      <>
        <p className={p}>The table below outlines our standard cancellation and refund schedule for each type of booking:</p>
        <TermsTable />
        <div className="bg-[#FFF7EB] border border-[#F59A16]/30 rounded-lg px-4 py-3 flex items-center gap-2.5 text-sm text-[#3F3F3F]">
          <Info className="w-5 h-5 text-[#D67800] shrink-0" aria-hidden="true" />
          <p><strong className="text-[#D67800] font-bold">Note:</strong> Cancellation charges and refunds are subject to the applicable booking terms and conditions.</p>
        </div>
      </>
    ),
  },
  {
    id: 'changing-your-booking',
    title: 'Changing Your Booking',
    body: (
      <>
        <p className={p}>Requests to change your stay dates, apartment preference, or guest details are subject to availability and any applicable rate differences at the time of modification.</p>
        <p className={p}>If a requested change falls outside the conditions of your original rate plan or notice period, it may be treated as a cancellation of the original reservation and a new booking at prevailing rates.</p>
      </>
    ),
  },
  {
    id: 'non-refundable-rates',
    title: 'Non-Refundable Rates',
    body: (
      <p className={p}>
        Discounted or promotional rates marked as <S>non-refundable</S> prior to payment cannot be cancelled for a refund once confirmed. Such bookings are only refundable if PAJASA cancels the reservation or where a refund is required by applicable law.
      </p>
    ),
  },
  {
    id: 'no-shows',
    title: 'No-Shows & Early Departure',
    body: (
      <ul className={`list-disc pl-6 space-y-2.5 marker:text-[#F59A16] ${p}`}>
        <li><S>No-Shows:</S> Failing to check in on the scheduled arrival date without prior notice is treated as a no-show and is non-refundable.</li>
        <li><S>Early Departure:</S> Unused nights resulting from an early checkout are generally non-refundable unless otherwise agreed in writing.</li>
        <li><S>Late Arrivals:</S> If your travel schedule is delayed, please notify us in advance so we can hold your apartment and coordinate a smooth check-in.</li>
      </ul>
    ),
  },
  {
    id: 'if-we-cancel',
    title: 'If We Cancel',
    body: (
      <p className={p}>
        In the unlikely event that a reserved apartment becomes unavailable or unsafe for occupancy due to urgent maintenance or operational issues, PAJASA will notify you as promptly as possible and offer your choice of either a comparable alternative apartment or a <S>full refund</S> of the amount paid.
      </p>
    ),
  },
  {
    id: 'events-beyond',
    title: 'Events Beyond Our Control',
    body: (
      <p className={p}>
        Where a stay is prevented or disrupted by events beyond reasonable control—such as natural disasters, severe weather, government orders, building-level restrictions, or essential utility failures—we will work with you in good faith to arrange flexible rebooking or reach a fair resolution on a case-by-case basis.
      </p>
    ),
  },
  {
    id: 'long-corporate',
    title: 'Long & Corporate Stays',
    body: (
      <p className={p}>
        Extended stays, monthly leases, group bookings, and corporate accounts may be subject to custom notice periods, minimum stay lengths, and tailored cancellation terms. These specific terms will be clearly set out in your booking confirmation or separate written agreement.
      </p>
    ),
  },
  {
    id: 'refunds',
    title: 'Refunds',
    body: (
      <>
        <p className={p}>
          Approved refunds are processed back to the <S>original payment method</S> used at the time of booking (such as bank transfer, UPI, credit/debit card, or corporate billing account).
        </p>
        <p className={p}>
          Refunds are typically initiated within <S>3–5 business days</S> of written cancellation confirmation, and may take an additional <S>5–7 business days</S> to reflect depending on your bank or payment gateway. Any non-recoverable bank or payment gateway deductions may apply where permitted.
        </p>
      </>
    ),
  },
  {
    id: 'changes-to-policy',
    title: 'Changes to This Policy',
    body: (
      <p className={p}>
        We may update this Cancellation Policy periodically to reflect changes in our operations or legal obligations. When we do, we will revise the “Last updated” date at the top of this page. The policy version in force at the time your booking was confirmed will apply to that booking.
      </p>
    ),
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    body: (
      <>
        <p className={p}>For cancellation requests, booking modifications, or refund inquiries, please reach out to our team:</p>
        <PolicyContactCard />
      </>
    ),
  },
];

export default function CancellationPolicyPage() {
  return (
    <PolicyLayout
      title="Cancellation Policy"
      path={PATH}
      subtitle="How to cancel or change your booking, and what to expect."
      updated="December 29, 2026"
      intro={
        <>
          <strong className="text-[#D67800] font-bold">In short:</strong> Cancellation terms depend on the rate plan chosen and are clearly shown before payment. The earlier you notify us, the more you can typically recover.
        </>
      }
      sections={SECTIONS}
    />
  );
}
