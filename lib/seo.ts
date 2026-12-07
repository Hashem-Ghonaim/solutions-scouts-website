import type { Metadata } from 'next';
import { getMessages, type Locale } from './i18n';
import { site } from './site';

type MetaKey = keyof ReturnType<typeof getMessages>['meta'];

export function buildMetadata(locale: Locale, key: Exclude<MetaKey, 'siteName'>, path = '', override?: { title?: string; description?: string }): Metadata {
  const m = getMessages(locale).meta;
  const entry = m[key] as { title: string; description: string };
  const title = override?.title ?? entry.title;
  const description = override?.description ?? entry.description;
  const url = `${site.url}/${locale}${path}`;
  // openGraph بتاع الصفحة بيلغي صورة الـ layout، فبنحط صورة الـ OG بتاعة اللغة صراحةً في كل صفحة
  const image = { url: `${site.url}/${locale}/opengraph-image`, width: 1200, height: 630, alt: m.siteName };
  return {
    metadataBase: new URL(site.url),
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { ar: `${site.url}/ar${path}`, en: `${site.url}/en${path}`, 'x-default': `${site.url}/en${path}` },
    },
    openGraph: {
      type: 'website', url, title, description, siteName: m.siteName,
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: locale === 'ar' ? 'en_US' : 'ar_EG',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}
