import { getMessages, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { site } from '@/lib/site';
import { JsonLd, PageHero } from '@/components/ui';
import { Process, FinalCta } from '@/components/sections/Home';
import { Check } from '@/components/Icons';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; return buildMetadata(locale, 'process', '/process'); }

export default async function ProcessPage({ params }: P) {
  const { locale } = await params;
  const m = getMessages(locale);
  const pp = m.processPage;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, url: `${site.url}/${locale}` }, { name: m.nav.process, url: `${site.url}/${locale}/process` }])} />
      <PageHero eyebrow={pp.eyebrow} title={pp.title} lead={pp.lead} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { label: m.nav.process }]} />
      <section className="section section--light cut-top">
        <div className="container">
          {m.process.steps.map((s, i) => (
            <article className="sblock" key={s.title}>
              <span className="sblock__n" data-reveal>{pp.phase} 0{i + 1}</span>
              <div data-reveal>
                <h2 className="sblock__t">{s.title}</h2>
                <p>{s.body}</p>
              </div>
              <div data-reveal style={{ ['--i' as string]: 1 }}>
                <h3 className="h3-label">{pp.deliverablesTitle}</h3>
                <ul className="checklist">{s.deliverables.map((x) => <li key={x}><span className="ck"><Check /></span>{x}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Process locale={locale} m={m} withLink={false} />
      <section className="section section--dark">
        <div className="container split">
          <h2 className="h2" data-reveal>{pp.needTitle}</h2>
          <ul className="checklist checklist--dark" data-reveal>
            {pp.need.map((x) => <li key={x}><span className="ck"><Check /></span>{x}</li>)}
          </ul>
        </div>
      </section>
      <FinalCta locale={locale} m={m} />
    </>
  );
}
