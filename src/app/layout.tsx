import type { Metadata } from 'next';
import Script from 'next/script';
import { preload } from 'react-dom';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/lib/seo';
import { BLOCKED_ROBOTS, SITE_INDEXABLE, SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/site';
import { DEFAULT_SHARE_IMAGE, SITE_DESCRIPTION, X_HANDLE } from '@/lib/social';

/** Google tag for the live site (Google Analytics 4) */
const GOOGLE_TAG_ID = 'G-DMF6YBPNWM';

// Business identity for search engines and AI answers (schema.org Organization + WebSite)
const ORGANIZATION_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'PAJASA Stay Solutions Pvt Ltd',
      alternateName: ['PAJASA Apartments', SITE_NAME],
      url: absoluteUrl('/'),
      logo: absoluteUrl('/images/logo-80.webp'),
      email: 'info@pajasaapartments.com',
      telephone: '+91-77387-77602',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'HD 183, C20, WeWork Enam Sambhav, G Block Road, Bandra Kurla Complex, Bandra East',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400051',
        addressCountry: 'IN',
      },
      sameAs: [
        'https://www.linkedin.com/company/pajasaapartments/',
        'https://www.facebook.com/pajasa.apartment',
        'https://www.instagram.com/pajasa.apartments',
        'https://twitter.com/pajasaapartment',
        'https://www.youtube.com/@pajasaapartments4393',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: absoluteUrl('/'),
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'PAJASA | Service Apartments in India & Global Hubs',
  description: SITE_DESCRIPTION,
  keywords: 'serviced apartments, PAJASA apartments, corporate housing, executive stay, service apartment in Mumbai, service apartment in Pune, service apartment in Bangalore, service apartment in Delhi',
  robots: SITE_INDEXABLE
    ? { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 }
    : BLOCKED_ROBOTS,
  // Defaults for any page that sets no social tags of its own (most go through withSocial)
  openGraph: { siteName: SITE_NAME, locale: 'en_IN', type: 'website', images: [DEFAULT_SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', site: X_HANDLE, creator: X_HANDLE, images: [DEFAULT_SHARE_IMAGE] },
  icons: {
    icon: '/icon-32.png',
    shortcut: '/icon-32.png',
    apple: '/icon-192.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preload('/fonts/plus-jakarta-sans-latin.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  preload('/fonts/inter-latin.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen flex flex-col selection:bg-[#F59A16] selection:text-slate-950">
        <JsonLd data={ORGANIZATION_LD} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
        {/* Google tag (GA4). Loads only on the live domain so test sites (pajasa.pajasa.com, localhost),
            which run this same build, do not add visits to the live analytics. */}
        <Script id="google-tag" strategy="afterInteractive">
          {`
            if (location.hostname === 'www.pajasaapartments.com') {
              var g = document.createElement('script');
              g.async = true;
              g.src = 'https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}';
              document.head.appendChild(g);
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            }
          `}
        </Script>
        <Script id="tawk-to-script" strategy="afterInteractive">
          {`
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/65400825f2439e1631ea0c5c/1he11vkv1';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
