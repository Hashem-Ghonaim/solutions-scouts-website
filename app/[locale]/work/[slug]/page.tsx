import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getMessages, locales, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { site } from '@/lib/site';
import { JsonLd, PageHero } from '@/components/ui';
import { FinalCta } from '@/components/sections/Home';
import { ProjectMock } from '@/components/Mockups';
import { Arrow } from '@/components/Icons';

type P = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => getMessages(locale).work.projects.map((p) => ({ locale, slug: p.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const p = getMessages(locale).work.projects.find((x) => x.slug === slug);
  if (!p) return {};
  return buildMetadata(locale, 'work', `/work/${slug}`, { title: `${p.title} | ${getMessages(locale).meta.siteName}`, description: p.outcome });
}

export default async function CaseStudy({ params }: P) {
  const { locale, slug } = await params;
  const m = getMessages(locale);
  const list = m.work.projects;
  const idx = list.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = list[idx];
  const next = list[(idx + 1) % list.length];
  const c = m.work.case;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, url: `${site.url}/${locale}` }, { name: m.nav.work, url: `${site.url}/${locale}/work` }, { name: p.title, url: `${site.url}/${locale}/work/${slug}` }])} />
      <PageHero eyebrow={p.tag} title={p.title} lead={p.outcome} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { href: `/${locale}/work`, label: m.nav.work }, { label: p.title }]} />
      <section className="section section--light" style={{ paddingTop: 0 }}>
        <div className="container case-media" data-reveal>
          <ProjectMock slug={p.slug} large />
        </div>
        <div className="container" style={{ marginTop: 'clamp(56px,8vw,112px)', display: 'grid', gap: 56 }}>
          <p className="notice" data-reveal>{c.permission}</p>
          <div className="case-grid">
            {(['challenge', 'scouted', 'built', 'result'] as const).map((k, i) => (
              <div className="case-item" key={k} data-reveal style={{ ['--i' as string]: i % 2 }}>
                <h2>{c[k]}</h2>
                <p>{p[k]}</p>
              </div>
            ))}
          </div>
          <div data-reveal>
            <h2 className="h3-label">{c.stack}</h2>
            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>{p.stack.map((s) => <li className="tag" key={s}>{s}</li>)}</ul>
          </div>
          <div data-reveal>
            <h2 className="h3-label">{c.gallery}</h2>
            <div className="gallery">
              <div className="gallery__ph">{m.common.placeholderShot}</div>
              <div className="gallery__ph">{m.common.placeholderShot}</div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--deep" style={{ paddingBlock: 0 }}>
        <div className="container">
          <Link href={`/${locale}/work/${next.slug}`} className="next-proj">
            <span style={{ display: 'grid', gap: 8 }}>
              <span className="eyebrow">{c.next}</span>
              <span className="next-proj__t">{next.title}</span>
            </span>
            <span className="arrow-xl"><Arrow size={26} className="" /></span>
          </Link>
        </div>
      </section>
      <FinalCta locale={locale} m={m} />
    </>
  );
}
