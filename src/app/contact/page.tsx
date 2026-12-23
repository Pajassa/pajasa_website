import type { Metadata } from 'next';
import { withPageSeo } from '@/lib/pageSeo';
import { ArrowUpRight, BadgeCheck, Building2, Clock, Globe, Mail, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { CopyButton } from '@/components/contact/CopyButton';

const baseMetadata: Metadata = {
  // Original page title kept from the WordPress site
  title: { absolute: 'Contact Us | PAJASA Apartments' },
  alternates: { canonical: '/contact/' },
  description:
    'Contact PAJASA Apartments for executive stays, group bookings and corporate GST billing. Call +91 77387 77602 or email info@pajasaapartments.com.',
};
// Meta title/description can be changed in the dashboard (Pages → built-in pages); these are the defaults
export const generateMetadata = (): Promise<Metadata> => withPageSeo('contact', baseMetadata);

const OFFICES = [
  {
    city: 'Mumbai',
    address: ['PAJASA Stay Solutions Pvt Ltd.', 'HD 183, C20, We Work Enam Sambhav, G Block Road, Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra, 400051'],
    gstin: '27AAHCP7561R1ZH',
    gstLabel: 'GSTIN MUMBAI - 27AAHCP7561R1ZH',
  },
  {
    city: 'Hyderabad',
    address: ['3RD, 1-60/8, CO WORKING SPACES KNR SQUARE BUILDING, GACHIBOWLI SERILINGAMPALLY, Hyderabad, Hyderabad, Telangana, 500023'],
    gstin: '36AAHCP7561R1ZI',
    gstLabel: 'GSTIN Hyderabad- 36AAHCP7561R1ZI',
  },
  {
    city: 'Gurugram',
    address: ['5TH, DLF TWO HORIZON CENTRE, We Work To Horizon Centre, GOLF COURSE ROAD SECTOR 43, Gurugram, Gurugram, Haryana, 122002'],
    gstin: '06AAHCP7561R1ZL',
    gstLabel: 'GSTIN Gurugram 06AAHCP7561R1ZL',
  },
];

const iconTile =
  'w-[42px] h-[42px] rounded-xl bg-[#EBF1EC] text-[#2F4F3E] flex items-center justify-center shrink-0 transition-colors';
const card = 'bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_2px_12px_rgba(15,23,42,0.03)]';

function InfoText({ label, value, truncate = true }: { label: string; value: string; truncate?: boolean }) {
  return (
    <div className="min-w-0">
      <span className="block text-[12.5px] font-medium text-[#64748B]">{label}</span>
      <span className={`mt-0.5 block font-display font-bold text-[14.5px] text-[#1E293B] group-hover:text-amber-600 transition-colors ${truncate ? 'truncate' : 'leading-snug'}`}>
        {value}
      </span>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="pt-16 sm:pt-20 bg-[#FAF9F6]">
      <section id="contact-hero" className="relative overflow-hidden bg-[#FAF9F6] py-12 sm:py-16 lg:py-20">
        {/* Decorative concentric circles and soft warm glow (top-right) */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] opacity-65 select-none" aria-hidden="true">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(253,230,138,0.35),rgba(254,243,199,0.15)_50%,transparent_70%)] blur-2xl" />
          <svg className="w-full h-full" viewBox="0 0 460 460" fill="none">
            <circle cx="260" cy="180" r="52" stroke="#E5E0D5" strokeWidth="1.2" />
            <circle cx="260" cy="180" r="102" stroke="#E5E0D5" strokeWidth="1.2" />
            <circle cx="260" cy="180" r="154" stroke="#E5E0D5" strokeWidth="1.2" />
            <circle cx="260" cy="180" r="210" stroke="#E5E0D5" strokeWidth="1.2" />
            <circle cx="260" cy="180" r="5" fill="#F59E0B" />
            <circle cx="158" cy="180" r="3.5" fill="#F59E0B" />
            <circle cx="312" cy="86" r="4" fill="#F59E0B" />
          </svg>
        </div>

        <div className="relative max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered hero header */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/90 text-amber-600 text-[11px] font-display font-bold uppercase tracking-[0.14em] shadow-2xs">
              <Mail className="w-3.5 h-3.5 text-amber-500" strokeWidth={2.1} aria-hidden="true" />
              <span>Contact Us</span>
            </div>
            <h1 className="mt-4 font-display font-extrabold text-2xl sm:text-3xl lg:text-[38px] sm:whitespace-nowrap text-[#1E293B] tracking-tight leading-[1.15]">
              Get in Touch with <span className="text-[#F59E0B]">PAJASA Apartments</span>
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-[#64748B] leading-relaxed max-w-2xl mx-auto">
              Have questions regarding executive stays, group bookings, or corporate GST billing? Our team is available 24/7.
            </p>
          </div>

          {/* Contact information | Send us a message */}
          <div id="corporate-hq" className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex">
              <div className={`${card} w-full h-full flex flex-col`}>
                <div>
                  <h2 className="font-display font-bold text-xl text-[#1E293B]">Contact Information</h2>
                  <p className="mt-1 text-[13px] text-[#64748B]">Direct channels for corporate bookings &amp; support.</p>
                </div>

                <div className="mt-5 flex-1 flex flex-col justify-between divide-y divide-slate-100">
                  <div className="group py-4 pt-2 flex items-center justify-between gap-3 flex-1">
                    <a href="mailto:info@pajasaapartments.com" className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className={`${iconTile} group-hover:bg-amber-50 group-hover:text-amber-600`}>
                        <Mail className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                      <InfoText label="Corporate Enquiries" value="info@pajasaapartments.com" />
                    </a>
                    <CopyButton
                      value="info@pajasaapartments.com"
                      message="Email copied: info@pajasaapartments.com"
                      ariaLabel="Copy corporate email"
                      className="p-1.5 rounded-lg text-[#1E293B] hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </CopyButton>
                  </div>

                  <div className="group py-4 flex items-center justify-between gap-3 flex-1">
                    <a href="tel:+917738777602" className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className={`${iconTile} group-hover:bg-amber-50 group-hover:text-amber-600`}>
                        <Phone className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                      <InfoText label="Business Contact Number" value="+91 77387 77602" truncate={false} />
                    </a>
                    <CopyButton
                      value="+91 77387 77602"
                      message="Phone copied: +91 77387 77602"
                      ariaLabel="Copy phone number"
                      className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:border-amber-400 hover:text-amber-700 text-[11px] font-semibold text-slate-600 transition-all cursor-pointer"
                    >
                      Copy
                    </CopyButton>
                  </div>

                  <a href="https://www.pajasaapartments.com" className="group py-4 flex items-center gap-3.5 flex-1">
                    <div className={`${iconTile} group-hover:bg-amber-50 group-hover:text-amber-600`}>
                      <Globe className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <InfoText label="PAJASA website" value="www.pajasaapartments.com" />
                  </a>

                  <div className="pt-4 pb-1 flex items-center gap-3.5 flex-1">
                    <div className={iconTile}>
                      <Clock className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[12.5px] font-medium text-[#64748B]">Business Working Hours</span>
                      <span className="mt-0.5 block font-display font-bold text-[14px] text-[#1E293B] leading-snug">
                        Mon – Sat: 9 am–6 pm IST | Sunday Closed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className={`${card} h-full`}>
                <h2 className="font-display font-bold text-xl text-[#1E293B]">Send us a message</h2>
                <p className="mt-1 text-[13px] text-[#64748B]">
                  Need assistance with corporate stays or bookings? Our team is here to help, 24/7.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Corporate locations */}
          <section aria-labelledby="corporate-offices-heading" className="mt-6 bg-[#FDF8EE] border border-[#F3E5C8] rounded-2xl p-6 md:p-7">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <h2 id="corporate-offices-heading" className="font-display font-bold text-xl text-[#1E293B]">Corporate Locations</h2>
                <p className="mt-0.5 text-[13px] text-[#64748B]">Our offices across major business locations.</p>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F5ED] border border-[#CBE7D5] self-start">
                <BadgeCheck className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
                <span className="font-display font-semibold text-xs text-[#1E293B]">Verified GST Entities</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {OFFICES.map((office) => (
                <article
                  key={office.city}
                  className="bg-white rounded-xl border border-[#EFE6D5] p-4 flex flex-col justify-between shadow-2xs hover:border-amber-300 transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#EBF1EC] text-[#2F4F3E] flex items-center justify-center shrink-0 mt-0.5">
                      <Building2 className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-[14.5px] text-[#1E293B]">{office.city}</h3>
                      <address className="mt-1 not-italic text-[11.5px] text-[#64748B] leading-relaxed">
                        {office.address.map((line, i) => (
                          <span key={i} className="block">{line}</span>
                        ))}
                      </address>
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-100 pl-[58px]">
                    <CopyButton
                      value={office.gstin}
                      message={`${office.city} GSTIN copied: ${office.gstin}`}
                      title="Click to copy GSTIN"
                      className="text-left font-display font-bold text-[11.5px] text-[#1E293B] hover:text-amber-600 transition-colors cursor-pointer"
                    >
                      {office.gstLabel}
                    </CopyButton>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
