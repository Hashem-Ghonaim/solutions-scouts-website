import Link from 'next/link';
import { getMessages, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { site } from '@/lib/site';
import { JsonLd, PageHero } from '@/components/ui';
import { Process, FinalCta } from '@/components/sections/Home';
import { Arrow, Check } from '@/components/Icons';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; return buildMetadata(locale, 'services', '/services'); }

export default async function ServicesPage({ params }: P) {
  const { locale } = await params;
  const m = getMessages(locale);
  const sp = m.servicesPage;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, url: `${site.url}/${locale}` }, { name: m.nav.services, url: `${site.url}/${locale}/services` }])} />
      <PageHero eyebrow={sp.eyebrow} title={sp.title} lead={sp.lead} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { label: m.nav.services }]} />
      <section className="section section--light cut-top">
        <div className="container">
          {sp.blocks.map((b, i) => (
            <article className="sblock" key={b.slug} id={b.slug}>
              <span className="sblock__n" data-reveal>0{i + 1}</span>
              <div data-reveal>
                <h2 className="sblock__t">{b.title}</h2>
                <p>{b.body}</p>
                <Link href={`/${locale}/services/${b.slug}`} className="btn btn--dark">{sp.explore}: {b.title}<Arrow size={18} /></Link>
              </div>
              <div data-reveal style={{ ['--i' as string]: 1 }}>
                <h3 className="h3-label">{sp.includes}</h3>
                <ul className="checklist">
                  {b.includes.map((x) => <li key={x}><span className="ck"><Check /></span>{x}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Process locale={locale} m={m} />
      <FinalCta locale={locale} m={m} />
    </>
  );
}
