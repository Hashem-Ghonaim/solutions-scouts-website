import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { getDir, getMessages, isLocale, locales, type Locale } from '@/lib/i18n';
import { site, whatsappLink } from '@/lib/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import ContactModal from '@/components/ContactModal';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { JsonLd } from '@/components/ui';
import { LocaleProvider } from '@/components/LocaleContext';
import '../globals.css';

const poppins = localFont({
  variable: '--font-poppins',
  display: 'swap',
  src: [
    { path: '../fonts/Poppins-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/Poppins-Medium.ttf', weight: '500', style: 'normal' },
    { path: '../fonts/Poppins-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: '../fonts/Poppins-Bold.ttf', weight: '700', style: 'normal' },
  ],
  fallback: ['system-ui', 'Segoe UI', 'Arial'],
});

const plexArabic = localFont({
  variable: '--font-plex-ar',
  display: 'swap',
  src: [
    { path: '../fonts/IBMPlexSansArabic-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/IBMPlexSansArabic-Medium.ttf', weight: '500', style: 'normal' },
    { path: '../fonts/IBMPlexSansArabic-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: '../fonts/IBMPlexSansArabic-Bold.ttf', weight: '700', style: 'normal' },
  ],
  fallback: ['Tahoma', 'Arial'],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export const viewport: Viewport = { themeColor: '#111a2d', colorScheme: 'dark' };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const m = getMessages(locale);

  const org = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.url}/#org`,
        name: 'Solutions Scouts',
        alternateName: ['سوليوشنز سكاوتس', 'Solution Scouts'],
        url: site.url,
        logo: { '@type': 'ImageObject', url: `${site.url}/brand/logo/logo-full-light.svg` },
        image: `${site.url}/${locale}/opengraph-image`,
        email: site.email,
        sameAs: site.social.map((s) => s.href),
        areaServed: [{ '@type': 'Country', name: 'Egypt' }, { '@type': 'Place', name: 'GCC' }],
        slogan: m.slogan.line1 + ' ' + m.slogan.line2,
        parentOrganization: { '@type': 'Organization', name: 'Morphive', url: 'https://morphivehub.com' },
      },
      { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: 'Solutions Scouts', inLanguage: ['ar', 'en'], publisher: { '@id': `${site.url}/#org` } },
    ],
  };

  return (
    <html lang={locale} dir={getDir(locale)} className={`${poppins.variable} ${plexArabic.variable}`}
      style={{ ['--pattern-url' as string]: `url(${process.env.NEXT_PUBLIC_BASE_PATH || ''}/brand/pattern/capsule-navy.webp)` }}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js');document.cookie='NEXT_LOCALE=${locale};path=/;max-age=31536000;samesite=lax'` }} />
        <JsonLd data={org} />
      </head>
      <body>
        <a href="#main" className="skip-link">{m.nav.skip}</a>
        <Header locale={locale} nav={m.nav} />
        <main id="main" tabIndex={-1}>
          <LocaleProvider value={{ locale, notFound: m.notFound }}>{children}</LocaleProvider>
        </main>
        <Footer locale={locale} m={m} />
        <ContactModal locale={locale} t={m.contact} closeLabel={m.nav.close} />
        <WhatsAppFloat href={whatsappLink(m.common.whatsappText)} label={m.common.whatsapp} />
        <Motion />
      </body>
    </html>
  );
}
