// Central site configuration - update these values in ONE place
// and they propagate across the entire website.

export const siteConfig = {
  name: 'MG HOLIDAYS',
  legalName: 'MG Holidays',
  tagline: 'Your Journey, Our Promise',
  description:
    'MG Holidays crafts unforgettable domestic and international holiday packages. Honeymoon, family, group and customized tours at the best prices.',
  url: 'https://www.mgholidays.in',
  logo: '/logo.png',

  // === Business details ===
  phone: '+91 97378 61563',
  phoneRaw: '+919737861563',
  phoneAlt: '+91 94092 38652',
  phoneAltRaw: '+919409238652',
  whatsapp: '919737861563', // digits only, with country code, no + sign
  email: 'info@mgholidays.in',
  address: 'India',
  // ========================

  social: {
    instagram: 'https://www.instagram.com/mgholidays52',
    facebook: 'https://www.facebook.com/share/193trPf1x1/',
    youtube: '',
  },

  stats: [
    { value: '200+', label: 'Happy Travellers' },
    { value: '100+', label: 'Tour Packages' },
    { value: '50+', label: 'Destinations' },
    { value: '24×7', label: 'Customer Support' },
  ],
};

export const waLink = (message = "Hi MG Holidays, I'd like to plan a trip.") =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

export const telLink = () => `tel:${siteConfig.phoneRaw}`;
export const telLinkAlt = () => `tel:${siteConfig.phoneAltRaw}`;
export const mailLink = () => `mailto:${siteConfig.email}`;

// Analytics IDs — read from env at build time. Leave blank in .env to disable.
export const analyticsConfig = {
  gaId: process.env.NEXT_PUBLIC_GA_ID || '',
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || '',
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || '',
};
