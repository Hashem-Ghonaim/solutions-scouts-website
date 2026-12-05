import { getMessages, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { site } from '@/lib/site';
import { JsonLd, PageHero } from '@/components/ui';
import { FinalCta } from '@/components/sections/Home';
import { ProjectCard, YoursCard } from '@/components/ProjectCard';
import WorkFilter from '@/components/WorkFilter';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; return buildMetadata(locale, 'work', '/work'); }

export default async function WorkPage({ params }: P) {
  const { locale } = await params;
  const m = getMessages(locale);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, url: `${site.url}/${locale}` }, { name: m.nav.work, url: `${site.url}/${locale}/work` }])} />
      <PageHero eyebrow={m.work.eyebrow} title={m.work.title} lead={m.work.lead} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { label: m.nav.work }]} />
      <section className="section section--light cut-top">
        <div className="container">
          <WorkFilter labels={m.work.filters}>
            {m.work.projects.map((p, i) => <ProjectCard key={p.slug} p={p} locale={locale} cta={m.common.viewCase} live={m.work.case.live} i={i % 2} />)}
            <YoursCard locale={locale} y={m.work.yours} i={2} />
          </WorkFilter>
        </div>
      </section>
      <FinalCta locale={locale} m={m} />
    </>
  );
}
