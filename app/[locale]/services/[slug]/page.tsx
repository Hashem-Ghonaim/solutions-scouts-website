import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getMessages, locales, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { serviceSlugs, site, type ServiceSlug } from '@/lib/site';
import { JsonLd, PageHero, StartButton } from '@/components/ui';
import { Process, Faq, FinalCta } from '@/components/sections/Home';
import { Arrow, Check, IconCare, IconSystem, IconWebsite } from '@/components/Icons';

type P = { params: Promise<{ locale: Locale; slug: string }> };
const isSlug = (s: string): s is ServiceSlug => (serviceSlugs as readonly string[]).includes(s);

export function generateStaticParams() {
  return locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  if (!isSlug(slug)) return {};
  return buildMetadata(locale, slug, `/services/${slug}`);
}

const icons = { websites: IconWebsite, systems: IconSystem, care: IconCare };

export default async function ServiceDetail({ params }: P) {
  const { locale, slug } = await params;
  if (!isSlug(slug)) notFound();
  const m = getMessages(locale);
  const sp = m.servicesPage;
  const d = sp.detail[slug];
  const block = sp.blocks.find((b) => b.slug === slug)!;
  const others = sp.blocks.filter((b) => b.slug !== slug);
  const Icon = icons[slug];
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, url: `${site.url}/${locale}` }, { name: m.nav.services, url: `${site.url}/${locale}/services` }, { name: block.title, url: `${site.url}/${locale}/services/${slug}` }])} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: block.title, serviceType: block.title, description: d.lead, url: `${site.url}/${locale}/services/${slug}`, inLanguage: locale, provider: { '@id': `${site.url}/#org` }, areaServed: [{ '@type': 'Country', name: 'Egypt' }, { '@type': 'Place', name: 'GCC' }] }} />
      <PageHero eyebrow={d.eyebrow} title={d.title} lead={d.lead} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { href: `/${locale}/services`, label: m.nav.services }, { label: block.title }]}>
        <div className="fade-in" style={{ ['--d' as string]: '0.7s', display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <StartButton locale={locale} label={m.nav.start} className="btn btn--lg" />
        </div>
      </PageHero>

      <section className="section section--light cut-top">
        <div className="container split">
          <div data-reveal style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
            <span className="card__icon" style={{ background: 'var(--urban-navy)' }}><Icon /></span>
            <h2 className="sblock__t" style={{ margin: 0 }}>{block.title}</h2>
            <p className="lead">{block.body}</p>
          </div>
          <div data-reveal>
            <h3 className="h3-label">{sp.includes}</h3>
            <ul className="checklist">{block.includes.map((x) => <li key={x}><span className="ck"><Check /></span>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split">
          <h2 className="h2" data-reveal>{d.fitTitle}</h2>
          <ul className="checklist checklist--dark" data-reveal>
            {d.fit.map((x) => <li key={x} style={{ color: '#fff' }}><span className="ck"><Check /></span>{x}</li>)}
          </ul>
        </div>
        <div className="container" style={{ marginTop: 72 }}>
          <div className="cards-3" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
            {others.map((o) => (
              <Link key={o.slug} href={`/${locale}/services/${o.slug}`} className="card" data-reveal>
                <h3 className="card__title" style={{ marginTop: 0 }}>{o.title}</h3>
                <p className="card__body">{o.short}</p>
                <span className="link-ghost">{m.common.learnMore}<Arrow size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Process locale={locale} m={m} />
      <Faq locale={locale} m={m} />
      <FinalCta locale={locale} m={m} />
    </>
  );
}
