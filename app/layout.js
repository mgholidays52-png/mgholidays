import './globals.css';
import { Providers } from './providers';
import { Toaster } from '@/components/ui/sonner';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import MobileStickyBar from '@/components/layout/MobileStickyBar';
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
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Your Journey, Our Promise`,
    description: siteConfig.description,
    images: [{ url: 'https://images.unsplash.com/photo-1531789965484-b656c2777ae2?w=1200', width: 1200, height: 630, alt: 'MG Holidays' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteConfig.url },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  areaServed: 'Worldwide',
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  sameAs: [siteConfig.social.instagram, siteConfig.social.facebook, siteConfig.social.youtube],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <Providers>
          <Header />
          <main className="pt-16 md:pt-20">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <MobileStickyBar />
          <Toaster position="top-center" richColors />
        </Providers>
      </body>
    </html>
  );
}
