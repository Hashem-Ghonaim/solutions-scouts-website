import type { Locale } from './i18n';

/**
 * Site configuration. Values marked TODO are placeholders until Hashem supplies
 * final details. They come from env so nothing is hardcoded in components.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://solutionsscouts.com').replace(/\/$/, ''),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@solutionsscouts.com',
  // WhatsApp in international format, digits only (used in wa.me links)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '201036623265',
  whatsappDisplay: '+20 10 3662 3265',
  address: {
    en: process.env.NEXT_PUBLIC_ADDRESS_EN || 'Egypt',
    ar: process.env.NEXT_PUBLIC_ADDRESS_AR || 'مصر',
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

/** Prefix a /public path with the base path (needed for the GitHub Pages preview). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
