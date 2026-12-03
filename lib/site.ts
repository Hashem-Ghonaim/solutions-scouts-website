import type { Locale } from './i18n';

/**
 * Site configuration. Values marked TODO are placeholders until Hashem supplies
 * final details. They come from env so nothing is hardcoded in components.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://solutionscouts.com').replace(/\/$/, ''),
  // TODO(Hashem): final contact email
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'CONTACT_EMAIL',
  // TODO(Hashem): WhatsApp number in international format, digits only (e.g. 2010xxxxxxx)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || 'WHATSAPP_NUMBER',
  address: {
    // TODO(Hashem): final address
    en: process.env.NEXT_PUBLIC_ADDRESS_EN || 'ADDRESS',
    ar: process.env.NEXT_PUBLIC_ADDRESS_AR || 'ADDRESS',
  } as Record<Locale, string>,
  // TODO(Hashem): real social profile links
  social: [
    { name: 'LinkedIn', href: '#' },
    { name: 'Instagram', href: '#' },
    { name: 'Facebook', href: '#' },
    { name: 'GitHub', href: '#' },
  ],
  flags: {
    showStats: process.env.NEXT_PUBLIC_SHOW_STATS === 'true',
    showTestimonials: process.env.NEXT_PUBLIC_SHOW_TESTIMONIALS === 'true',
  },
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '',
};

export const isPlaceholder = (v: string) => /^[A-Z_]+$/.test(v);

export function whatsappLink(text: string) {
  const n = isPlaceholder(site.whatsapp) ? '' : site.whatsapp;
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}

export const serviceSlugs = ['websites', 'systems', 'care'] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const staticPaths = ['', '/services', ...serviceSlugs.map((s) => `/services/${s}`), '/work', '/process', '/about', '/contact', '/privacy'];
