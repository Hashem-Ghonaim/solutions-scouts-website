import { getMessages, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { site } from '@/lib/site';
import { JsonLd, PageHero, SectionHead } from '@/components/ui';
import { Why, FinalCta } from '@/components/sections/Home';
import { valueIcons } from '@/components/Icons';
import { BrandSymbol } from '@/components/Logo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; return buildMetadata(locale, 'about', '/about'); }

export default async function AboutPage({ params }: P) {
  const { locale } = await params;
  const m = getMessages(locale);
  const a = m.about;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, url: `${site.url}/${locale}` }, { name: m.nav.about, url: `${site.url}/${locale}/about` }])} />
      <PageHero eyebrow={a.eyebrow} title={a.title} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { label: m.nav.about }]} />
      <section className="section section--light cut-top">
        <div className="container">
          <p className="statement" data-reveal style={{ maxWidth: '26em', fontSize: 'clamp(1.5rem,3.2vw,2.75rem)' }}>{a.story}</p>
        </div>
        <div className="container" style={{ marginTop: 'clamp(72px,10vw,140px)' }}>
          <SectionHead eyebrow={a.valuesTitle} title={`${m.slogan.line1} ${m.slogan.line2}`} />
          <div className="values">
            {a.values.map((v, i) => {
              const I = valueIcons[i];
              return (
                <article className="value" key={v.title} data-reveal style={{ ['--i' as string]: i }}>
                  <span className="value__ic"><I /></span>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section section--dark">
        <div className="container">
          <SectionHead eyebrow={a.teamTitle} title={a.teamTitle} lead={a.teamLead} />
          <div className="team">
            {a.team.map((t) => (
              <figure className="member" key={t.name} data-reveal style={{ margin: 0 }}>
                <div className="member__ph"><BrandSymbol tone="color-dark" /></div>
                <figcaption><b>{t.name}</b><span>{t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Why locale={locale} m={m} />
      <FinalCta locale={locale} m={m} />
    </>
  );
}
