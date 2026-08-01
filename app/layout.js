import './globals.css';
import { Suspense } from 'react';
import { Providers } from './providers';
import { Toaster } from '@/components/ui/sonner';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import MobileStickyBar from '@/components/layout/MobileStickyBar';
import Analytics from '@/components/Analytics';
import { siteConfig } from '@/config/site';

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Domestic & International Holiday Packages`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'MG Holidays', 'travel agency India', 'holiday packages',
    'honeymoon packages', 'international tours', 'domestic tours',
    'Kashmir packages', 'Bali packages', 'Dubai packages', 'Maldives honeymoon',
    'customized tours India',
  ],
  authors: [{ name: siteConfig.name }],
  icons: { icon: '/logo.png', apple: '/logo.png' },
  openGraph: {
    type: 'website', locale: 'en_IN', url: siteConfig.url, siteName: siteConfig.name,
    title: `${siteConfig.name} — Your Journey, Our Promise`, description: siteConfig.description,
    images: [{ url: '/logo.png', width: 1024, height: 1024, alt: 'MG Holidays' }],
  },
  twitter: { card: 'summary_large_image', title: siteConfig.name, description: siteConfig.description },
  robots: { index: true, follow: true },
  alternates: { canonical: siteConfig.url },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  telephone: [siteConfig.phone, siteConfig.phoneAlt],
  email: siteConfig.email,
  logo: `${siteConfig.url}/logo.png`,
  image: `${siteConfig.url}/logo.png`,
  areaServed: 'Worldwide',
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  sameAs: [siteConfig.social.instagram, siteConfig.social.facebook].filter(Boolean),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <Providers>
          <Suspense fallback={null}><Analytics /></Suspense>
          <Header />
          <main className="pt-16 md:pt-20">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <MobileStickyBar />
          <Toaster position="top-center" richColors />
          {/* Netlify Forms detection stub (invisible) — enables free lead backup on Netlify hosting */}
          <form name="mg-enquiry" data-netlify="true" hidden>
            <input type="text" name="name" />
            <input type="text" name="mobile" />
            <input type="email" name="email" />
            <input type="text" name="destination" />
            <input type="text" name="travelDate" />
            <input type="text" name="travellers" />
            <input type="text" name="budget" />
            <textarea name="message"></textarea>
          </form>
        </Providers>
      </body>
    </html>
  );
}
