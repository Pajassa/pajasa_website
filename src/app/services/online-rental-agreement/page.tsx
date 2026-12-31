import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { withPageSeo } from '@/lib/pageSeo';
import { withSocial } from '@/lib/social';
import { JsonLd, breadcrumbLd } from '@/lib/seo';
import { RentalAgreementForm, TocNav, type TocItem } from '@/components/rental-agreement/RentalAgreementInteractive';
import { RENTAL_CITIES } from '@/data/rentalAgreement';

// Online rental agreement page: structure, spacing and wording follow the approved Google Sites demo;
// colours are the PAJASA theme (orange #F59A16, dark #22262c, cream #faf9f6).

const PATH = '/services/online-rental-agreement/';
const HERO = 'https://dcdza1qr0mu11.cloudfront.net/uploads/wp-media/1798711006663-510dcafd.webp';

const base: Metadata = withSocial(
  {
    title: { absolute: 'Online Rental Agreement Services | PAJASA' },
    description:
      'Legally valid online rent agreements by PAJASA: drafting, stamp duty, registration and e-signing for landlords and tenants in Mumbai, Pune, Delhi, Bangalore, Hyderabad, Kolkata, Chennai and Gurugram.',
    alternates: { canonical: PATH },
  },
  { path: PATH, images: [HERO] },
);

export const generateMetadata = () => withPageSeo('services/online-rental-agreement', base);

const FAQS = [
  {
    q: 'What is an online rental agreement?',
    a: 'An online rental agreement is a legally binding digital contract between a landlord and a tenant for a defined period. It outlines all agreed-upon terms and conditions—including rent amount, security deposit, duration, and maintenance responsibilities—generated through an online platform in accordance with regional laws.',
  },
  {
    q: 'What is the difference between an 11-month agreement and a lease agreement?',
    a: 'A rent-and-license (leave and license) arrangement lasts up to 11 months and is generally exempt from state Rent Control Laws, offering more flexibility for both parties. A lease agreement lasts longer (such as a year and a half or more) and falls under the Rent Control Laws established by the state government.',
  },
  {
    q: 'Is an 11-month rent agreement required to be registered?',
    a: 'While a leave and license arrangement of up to 11 months is generally exempt from Rent Control Laws, registering the rental agreement with an authorized government entity is strongly recommended. If a dispute ever arises, a judge will only accept a registered rental contract as admissible legal evidence.',
  },
  {
    q: 'How is the stamp paper value determined for a rent agreement?',
    a: 'The required stamp paper value varies depending on the city and the monthly rent amount. For example, in Delhi, the prevailing practice is to use a stamp paper of Rs. 100 or more to comply with legal requirements and avoid disputes related to stamp duty payment.',
  },
  {
    q: 'Are digitally signed rental agreements legally valid in India?',
    a: 'Yes. Digitally signed rent agreements are widely accepted as legally valid documents when executed through a reputable platform that complies with electronic signature regulations, ensuring authenticity and integrity without requiring physical presence.',
  },
  {
    q: 'Can I use a registered rent agreement as valid address proof?',
    a: 'Yes, a registered rent agreement is accepted as valid proof of address by most government agencies and financial institutions. It is always advisable to confirm the specific verification criteria of the institution you are submitting it to.',
  },
  {
    q: 'What cities does PAJASA cover for online rental agreement services?',
    a: 'PAJASA provides online rental agreement drafting, stamp duty compliance, registration, and digital execution across Mumbai, Pune, New Delhi, Bangalore, Hyderabad, Kolkata, Chennai, and Gurugram.',
  },
  {
    q: 'What happens if there is no written rental agreement?',
    a: 'Operating without a written rental agreement exposes both landlords and tenants to legal and financial complications. Without clearly documented terms, disputes regarding rent payments, security deposits, maintenance, property damage, and termination become far more difficult to resolve.',
  },
];

const FORMS = [
  {
    id: 'form-fixed-term',
    title: 'Fixed-Term Lease Agreement',
    text: 'A fixed-term lease agreement, also known as a lease deed, specifies a specific duration for the lease. This type of agreement outlines the start and end dates of the tenancy, and both parties are obligated to adhere to the terms for the entire duration. Fixed-term leases provide stability and security for both landlords and tenants, as the terms cannot be changed until the lease expires.',
  },
  {
    id: 'form-month-to-month',
    title: 'Month-to-Month Rental Agreement',
    text: 'A month-to-month rental agreement, also called a periodic rental agreement, doesn’t have a fixed duration. Instead, it automatically renews on a monthly basis unless either party gives notice to terminate the agreement. This type of agreement offers flexibility, making it suitable for tenants who require short-term arrangements or for landlords who prefer the ability to adjust terms more frequently.',
  },
  {
    id: 'form-sublease',
    title: 'Sublease Agreement',
    text: 'A sublease agreement allows a tenant (the sublessor) to rent out all or a portion of the property to another tenant (the sublessee) for a specified period. The original tenant remains responsible for the lease with the landlord, but they become the sublessor for the sublessee. Sublease agreements are common when the primary tenant needs to temporarily vacate the premises but wants to retain the right to return.',
  },
  {
    id: 'form-leave-license',
    title: 'Leave and License Agreement',
    text: 'A leave and license agreement is a type of agreement where the tenant is granted the license to use the property for a specified period. Unlike a lease agreement, a license doesn’t transfer any ownership rights to the tenant. This type of agreement is commonly used for shorter-term arrangements and provides the landlord with more flexibility in regaining possession of the property.',
  },
];

const INK = 'text-[#22262c]';
const P = 'text-[16px] leading-[1.85] text-slate-600';
const UL = 'list-disc pl-6 space-y-2.5 text-[16px] leading-[1.8] text-slate-600 marker:text-[#F59A16]';
const H2 = `scroll-mt-28 text-2xl font-bold tracking-tight ${INK}`;
const H3 = `text-lg font-semibold ${INK}`;
const EYEBROW = 'text-[11px] font-bold tracking-[0.14em] uppercase text-[#D67800]';

/** Article sections, in order; their ids feed the table of contents. */
const SECTIONS: { id: string; title: string; toc?: string; body: ReactNode; children?: TocItem['children'] }[] = [
  {
    id: 'section-1',
    title: 'Online Rental Agreement',
    body: (
      <p className={P}>
        The document known as an Online rental agreement serves as a legal contract between the landlord and the renter for a certain period. It includes a set of terms and conditions. All of these are agreed upon by both parties, and each one of them must adhere to them. The rental agreement is extended for an additional period equal to the one specified in the contract.
      </p>
    ),
  },
  {
    id: 'section-2',
    title: 'How Can I Get a Rent Agreement Online?',
    body: (
      <>
        <p className={P}>
          Getting a rent agreement online has become a hassle-free process. Various online platforms offer user-friendly interfaces that guide you through the steps of creating a rent agreement tailored to your specific needs. These platforms typically require you to provide essential details such as tenant and landlord information, rent amount, deposit details, and the duration of the lease. Once you’ve filled in the required information, the platform generates a legally binding rent agreement that adheres to the laws and regulations of your region.
        </p>
        <p className={P}>
          It is observed that the relationship between a landlord and a tenant is often a difficult one. Any disputes that arise between the two parties are pretty prevalent in India. It is crucial to have a rent agreement to settle any difficulties of this kind. First things first, before we get into the specifics of the home rental agreement structure and the process for registering a rental agreement online, go over the legal protections afforded to landlords and renters in India. Our services for rental agreements are available in the following cities:
        </p>
        <ul className="list-disc list-inside grid grid-cols-2 sm:grid-cols-4 gap-y-2 gap-x-4 pt-2 text-[15px] font-medium text-slate-700 marker:text-[#F59A16]">
          {RENTAL_CITIES.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </>
    ),
  },
  {
    id: 'section-3',
    title: 'Why is it Vital to Have an Online Rental Agreement',
    toc: 'Why is it Vital to Have an Online Rental Agreement?',
    body: (
      <>
        <p className={P}>
          Because disagreements between two parties may affect their relationship, having a rental agreement will make it much simpler to handle any situation that may arise. The rights of both of the persons concerned will be safeguarded as a result. Before signing any essential document, both parties to a rental agreement must first take the time to read it thoroughly and with concentration. Rent agreement online charges include all registration fees. It is vital to have a rent agreement to take care of any issues that may emerge between the landlord and the tenant because there is a range of causes, such as the following:
        </p>
        <ul className={UL}>
          <li>Without the landlord’s knowledge, the renter has already started renting out other units on the property.</li>
          <li>The rent is raised without any previous notification from the landlord.</li>
          <li>The tenant is organizing and operating their company inside the premises at this time.</li>
          <li>There has been no return of the tenant’s security deposit from the landlord.</li>
          <li>The renter is responsible for the property damage.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'section-4',
    title: 'Various Forms of Rental Agreements',
    children: FORMS.map((f) => ({ id: f.id, label: f.title })),
    body: (
      <>
        <p className={P}>
          In India, a rental agreement might be one of two different sorts of papers. The first one is a lease agreement that will be in effect for at least a year and a half. The Rent Control Laws the state government has established apply to this agreement. The second kind of contract is a rent-and-license arrangement that may last for a maximum of eleven months. The laws governing rent control do not apply to this agreement. These agreements vary based on the duration of the lease, the nature of the tenancy, and the specific needs of the parties involved. Here are some common types of rent agreements in India:
        </p>
        <div className="space-y-6 pt-3">
          {FORMS.map((f, i) => (
            <div key={f.id} id={f.id} className="scroll-mt-28 space-y-1.5">
              <h3 className={H3}>{i + 1}. {f.title}:</h3>
              <p className={P}>{f.text}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'section-5',
    title: 'Advantages of Registering the Online Rental Agreement',
    body: (
      <>
        <p className={P}>
          Producing a record of the agreement via registration with an authorised government entity is known as registration. This step is necessary because, if there is a disagreement, a judge will only accept as evidence the rental contract that has been registered. It is essential to have a rental contract registered with a registrar authorized to do so. There are a lot of positive aspects associated with writing a rental contract with the registrar.
        </p>
        <p className={P}>The following is a list of some of them:</p>
        <ul className={UL}>
          <li>To get embroiled in a court dispute is something that nobody wants to do. Before renting out a piece of property, an appropriate and legally binding agreement must be in place. You can save a significant amount of legal hassle if the rental agreement paperwork is registered.</li>
          <li>There is a piece of legal proof regarding the same situation if the rental agreement is registered, which is one of the most significant advantages of doing so. If in the future either party is involved in any type of legal issue, this registered rent agreement will be an essential document that may assist them in avoiding unnecessary legal headaches and helping them get out of the conflict.</li>
          <li>If you do not have a rental contract that is registered with an authorised government organisation, you will not be able to take advantage of any laws that have been passed by the government.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'section-6',
    title: 'A House Rent Agreement Format',
    body: (
      <p className={P}>
        Signing an online rental agreement in Mumbai is binding for both the landlord and the tenant. It is the easiest and most effective way to handle the vast majority of disagreements that might arise between the two parties. On several websites, a detailed template for a rental agreement is offered as a free download. This template covers all the essentials.
      </p>
    ),
  },
  {
    id: 'section-7',
    title: 'Stamp Duty for 11-Month Rent Agreement',
    body: (
      <>
        <h3 className={`${H3} pt-1`}>What information is included in the rental agreement?</h3>
        <p className={P}>
          In a rent agreement document, the various details that are listed include information about both parties. Information about the property, the method of rent payment, the notice period, the length of the lock-in period, and everything that is included in the houses, such as lights, fans, geysers, and so on.
        </p>
        <p className={P}>
          Let us look at some of the most typical errors people make when it comes to the shape of a home rent agreement, since these faults tend to lead to numerous difficulties in the future:
        </p>
        <ul className={UL}>
          <li>There is no information provided on the conditions that might result in the eviction of the renter.</li>
          <li>The duration of the lock-in period, as well as its conclusion, are not discussed. The lock-in period is the shortest time during which the renter is not permitted to quit the premises. In addition to this, the notice time that must pass before the agreement may be terminated must be indicated.</li>
          <li>Omitting to state the total amount of the rent that is due, the accepted methods of payment, and any extra fees that may apply.</li>
          <li>There is no mention of any clauses about the subletting of property or a power of attorney.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'section-8',
    title: 'The Rights of Landlords in India',
    body: (
      <p className={P}>
        The rental laws now in effect in India provide for the protection of landlord rights. The landlord holds the right to evict the tenant in situations such as the tenant breaking the terms of the rental agreement, the tenant not paying the rent on time, the tenant misusing the property, the tenant engaging in illegal activities, or the tenant subletting all or part of the rented property without the landlord’s consent. The landlord also has the power to raise the rent, and also the ability to take temporary possession of the property if any maintenance or renovation work has to be completed.
      </p>
    ),
  },
  {
    id: 'section-9',
    title: 'Understanding the Simple Rent Agreement',
    body: (
      <p className={P}>
        A simple rent agreement outlines the terms and conditions of the rental arrangement without unnecessary complexities. It typically covers essential aspects such as the rent amount, duration of the lease, security deposit details, responsibilities of both parties, and any additional clauses agreed upon. Online platforms often provide customizable templates for simple rent agreements, making it easier for users to create an agreement that suits their specific situation.
      </p>
    ),
  },
  {
    id: 'section-10',
    title: 'The Implications of No Rental Agreement',
    body: (
      <p className={P}>
        Not having a rental agreement in place can lead to potential legal and financial complications for both landlords and tenants. A properly drafted rental agreement serves as a legally binding document that outlines the rights and responsibilities of each party. Without an agreement, disputes related to rent payments, maintenance, and termination can become challenging to resolve.
      </p>
    ),
  },
  {
    id: 'section-11',
    title: 'The Validity of Digitally Signed Rent Agreements',
    body: (
      <p className={P}>
        Digitally signed rent agreements have gained acceptance as legally valid documents in many jurisdictions. Online platforms provide secure mechanisms for e-signatures, ensuring the authenticity and integrity of the agreement. It’s essential to choose a reputable platform that complies with electronic signature regulations to ensure the validity of the digitally signed rent agreement.
      </p>
    ),
  },
  {
    id: 'section-12',
    title: 'Stamp Paper Value for Rent Agreements',
    body: (
      <p className={P}>
        The value of stamp paper required for a rent agreement can vary based on the city and the rent amount. In Delhi, the prevailing practice is to use a stamp paper of higher value, such as Rs. 100 or more, to ensure the validity of the agreement. This practice aligns with legal requirements and helps prevent disputes related to stamp duty payment.
      </p>
    ),
  },
  {
    id: 'section-13',
    title: 'Cost of Rent Agreement Services',
    body: (
      <p className={P}>
        The cost of using online rent agreement services varies depending on the platform and the features offered. Many platforms offer free basic templates, while others provide premium features at a reasonable cost. When considering the cost, it’s essential to weigh the convenience, legal compliance, and time savings that online services offer.
      </p>
    ),
  },
  {
    id: 'section-14',
    title: 'Validity of Online Agreements Without Signatures',
    body: (
      <p className={P}>
        Online rent agreements typically involve electronic signatures, which are legally recognized in many jurisdictions. Electronic signatures provide a secure and efficient way to validate agreements without the need for physical presence. However, the validity of an online agreement without signatures may depend on local laws and the specific circumstances of the rental arrangement.
      </p>
    ),
  },
  {
    id: 'section-15',
    title: 'Rent Agreement as Address Proof',
    body: (
      <p className={P}>
        A rent agreement is indeed a valid address-proof document in most cases. Many official institutions, including government agencies and financial institutions, accept a registered rent agreement as valid proof of address. It’s advisable to check the specific requirements of the institution you’re dealing with to ensure the rent agreement meets their criteria for address verification.
      </p>
    ),
  },
  {
    id: 'section-16',
    title: 'About the Service Provider — PAJASA',
    body: (
      <p className={P}>
        PAJASA provides end-to-end online rental agreement and stay solutions across Mumbai, Pune, New Delhi, Bangalore, Hyderabad, Kolkata, Chennai, and Gurugram, assisting both landlords and tenants with drafting, stamp duty compliance, registration, and digital execution.
      </p>
    ),
  },
];

const TOC: TocItem[] = [
  ...SECTIONS.map((s) => ({ id: s.id, label: s.toc ?? s.title, children: s.children })),
  { id: 'contact', label: 'Ready to Get Your Online Rental Agreement?' },
  { id: 'faq', label: 'Frequently Asked Questions (FAQ)' },
  { id: 'contact-form', label: 'Contact Form' },
];

const STEPS = [
  { title: 'Share Details', text: 'Submit your city, agreement type, and basic tenancy details using the form.' },
  { title: 'Draft & Stamp Duty Review', text: 'Our team prepares your tailored agreement draft and guides you on applicable stamp duty.' },
  { title: 'E-Sign & Registration', text: 'Complete digital execution and registration smoothly with our end-to-end assistance.' },
];

export default function OnlineRentalAgreementPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div id="top" className={`bg-white text-slate-700 font-['Inter',system-ui,sans-serif] antialiased`}>
      <JsonLd data={[breadcrumbLd([['Home', '/'], ['Services', '/services/'], ['Online Rental Agreement', PATH]]), faqLd]} />

      {/* Hero: soft warm mesh gradient (top padding includes the fixed site header) */}
      <section className="border-b border-slate-200/70 overflow-hidden bg-white bg-[radial-gradient(at_10%_20%,rgba(255,247,235,0.95)_0px,transparent_50%),radial-gradient(at_88%_15%,rgba(255,241,220,0.9)_0px,transparent_48%),radial-gradient(at_78%_82%,rgba(250,249,246,0.95)_0px,transparent_50%),radial-gradient(at_25%_88%,rgba(253,235,208,0.6)_0px,transparent_50%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F59A16]" aria-hidden="true" />
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-slate-600">PAJASA RENTAL SERVICES</span>
              </div>
              <h1 className={`font-['Plus_Jakarta_Sans',system-ui,sans-serif] font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight ${INK} leading-[1.1]`}>
                Online Rental Agreement <br className="hidden sm:block" />Services by PAJASA
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Create hassle-free, legally binding online rent agreements tailored to regional laws across major Indian cities—protecting both landlords and tenants with clarity, compliance, and ease.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a href="#contact-form" className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white ${INK} hover:text-[#D67800] font-semibold text-sm border border-slate-200/80 shadow-md shadow-slate-200/60 hover:shadow-lg transition-all`}>
                  <span>Get Started with PAJASA</span>
                  <span className="text-[#F59A16]" aria-hidden="true">&rarr;</span>
                </a>
                <a href="#section-1" className={`inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#22262c] transition-colors`}>
                  <span>Explore Guide</span>
                  <span aria-hidden="true">&darr;</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl border-4 border-white shadow-xl overflow-hidden bg-white">
                <img src={HERO} alt="Online Rent Agreement: Legal, Valid, Protected by PAJASA" width={1054} height={681} fetchPriority="high" className="w-full h-auto object-cover block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky table of contents + single-column article */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          <aside
            aria-label="Table of Contents"
            className="w-full lg:w-[280px] xl:w-[300px] lg:shrink-0 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5"
          >
            <p className={`${EYEBROW} mb-4`}>Table of Contents</p>
            <TocNav items={TOC} />
          </aside>

          <div className="w-full min-w-0 flex-1">
            <article className="max-w-3xl bg-white">
              {SECTIONS.map((s, i) => (
                <div key={s.id}>
                  <section className={`${i === 0 ? 'pb-10' : 'py-10'} space-y-4`}>
                    <h2 id={s.id} className={`${H2} ${i === 0 ? 'sm:text-3xl' : ''}`}>{s.title}</h2>
                    {s.body}
                  </section>
                  <hr className="border-t border-slate-200" />
                </div>
              ))}

              <section className="pt-10 pb-4 space-y-6">
                <div className="space-y-3">
                  <h2 id="contact" className={H2}>Ready to Get Your Online Rental Agreement?</h2>
                  <p className={P}>
                    Start your legally valid online rental agreement with PAJASA today. Our team assists both landlords and tenants with smooth drafting, stamp duty compliance, registration, and digital execution across Mumbai, Pune, New Delhi, Bangalore, Hyderabad, Kolkata, Chennai, and Gurugram.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a href="#contact-form" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F59A16] hover:bg-[#E08905] text-white text-sm font-semibold transition-colors shadow-sm">
                    <span>Get Started with PAJASA</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                  <a href="#top" className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-slate-600 hover:text-[#22262c] transition-colors">
                    Back to Top &uarr;
                  </a>
                </div>
              </section>
            </article>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <section id="faq" className="w-full scroll-mt-24 border-t border-slate-200/80 bg-[#faf9f6] py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="space-y-3 mb-10">
            <p className={EYEBROW}>Common Questions</p>
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${INK}`}>Frequently Asked Questions (FAQ)</h2>
            <p className="text-[16px] leading-relaxed text-slate-600 max-w-2xl">
              Everything you need to know about online rental agreements, stamp duty, e-signatures, registration, and PAJASA&apos;s service coverage across India.
            </p>
          </div>
          <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[16px] font-semibold ${INK} hover:text-[#D67800] transition-colors [&::-webkit-details-marker]:hidden`}>
                  <h3 className="text-[16px] font-semibold">{f.q}</h3>
                  <span className="shrink-0 text-[#F59A16] transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-[1.8] text-slate-600 pr-6">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section id="contact-form" className="w-full scroll-mt-24 bg-white border-t border-slate-200/80 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className={EYEBROW}>Contact PAJASA</p>
                <h2 id="rental-form-heading" className={`text-2xl sm:text-3xl font-bold tracking-tight ${INK}`}>Request Your Online Rental Agreement</h2>
                <p className="text-[16px] leading-relaxed text-slate-600">
                  Fill out the details below and our team will get in touch to help draft, stamp, and register your rental agreement.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-slate-500">How It Works</h3>
                <ol className="space-y-4">
                  {STEPS.map((s, i) => (
                    <li key={s.title} className="flex items-start gap-3.5">
                      <span className="shrink-0 w-7 h-7 rounded-full bg-[#FFF7EB] border border-[#FDEBD0] text-[#B86400] text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                      <div>
                        <p className={`text-sm font-semibold ${INK}`}>{s.title}</p>
                        <p className="text-sm text-slate-600 leading-relaxed">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200/80">
                <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-slate-500 pt-4">Supported Service Cities</h3>
                <ul className="flex flex-wrap gap-2">
                  {RENTAL_CITIES.map((c) => (
                    <li key={c} className="px-3 py-1 rounded-full bg-[#faf9f6] border border-slate-200 text-xs font-medium text-slate-700">{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm">
                <RentalAgreementForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
