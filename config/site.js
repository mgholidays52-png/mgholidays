// Central site configuration - update these values in ONE place
// and they propagate across the entire website.

export const siteConfig = {
  name: 'MG HOLIDAYS',
  legalName: 'MG Holidays',
  tagline: 'Your Journey, Our Promise',
  description:
    'MG Holidays crafts unforgettable domestic and international holiday packages. Honeymoon, family, group and customized tours at the best prices.',
  url: 'https://www.mgholidays.in',
  logo: '/logo.svg',

  // === REPLACE THESE WITH REAL BUSINESS DETAILS ===
  phone: '+91 99999 99999',
  phoneRaw: '+919999999999',
  whatsapp: '919999999999', // digits only, with country code, no + sign
  email: 'info@mgholidays.in',
  address: 'India',
  // ================================================

  social: {
    instagram: 'https://instagram.com/mgholidays',
    facebook: 'https://facebook.com/mgholidays',
    youtube: 'https://youtube.com/@mgholidays',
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
export const mailLink = () => `mailto:${siteConfig.email}`;
