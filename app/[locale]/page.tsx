import { getMessages, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { JsonLd } from '@/components/ui';
import { Hero, Positioning, Services, Process, Work, Why, Marquee, Stats, Testimonials, Faq, FinalCta } from '@/components/sections/Home';

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return buildMetadata(locale, 'home');
}

export default async function Home({ params }: P) {
  const { locale } = await params;
  const m = getMessages(locale);
  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: locale,
    mainEntity: m.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const servicesLd = m.servicesPage.blocks.map((b) => ({
    '@context': 'https://schema.org', '@type': 'Service', name: b.title, description: b.body, inLanguage: locale,
    url: `${site.url}/${locale}/services/${b.slug}`, provider: { '@id': `${site.url}/#org` },
  }));
  const s = { locale, m };
  return (
    <>
      <JsonLd data={faqLd} />
      <JsonLd data={servicesLd} />
      <Hero {...s} />
      <Positioning {...s} />
      <Services {...s} />
      <Process {...s} />
      <Work {...s} />
      <Why {...s} />
      <Marquee {...s} />
      <Stats {...s} />
      <Testimonials {...s} />
      <Faq {...s} />
      <FinalCta {...s} />
    </>
  );
}
