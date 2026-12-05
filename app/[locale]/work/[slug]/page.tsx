import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getMessages, locales, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { asset, site } from '@/lib/site';
import { JsonLd, PageHero } from '@/components/ui';
import { FinalCta } from '@/components/sections/Home';
import { ProjectLogo } from '@/components/ProjectCard';
import { Arrow, Check } from '@/components/Icons';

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
      <PageHero eyebrow={p.tag} title={p.title} lead={p.outcome} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { href: `/${locale}/work`, label: m.nav.work }, { label: p.title }]}>
        <div className="fade-in case-hero-meta" style={{ ['--d' as string]: '0.7s' }}>
          <ProjectLogo p={p} size={64} />
          {p.url ? <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">{c.visit}<Arrow size={18} /></a> : null}
        </div>
      </PageHero>

      <section className="section section--light cut-top">
        <div className="container case-media" data-reveal>
          <div className="case-cover">{p.url ? <div className="case-cover__bar"><i /><i /><i /></div> : null}<img src={asset(p.cover)} alt={p.title} /></div>
        </div>
        <div className="container case-body">
          <div data-reveal>
            <h2 className="h3-label">{c.features}</h2>
            <ul className="checklist">{p.features.map((x) => <li key={x}><span className="ck"><Check /></span>{x}</li>)}</ul>
          </div>
          <div data-reveal style={{ ['--i' as string]: 1, display: 'grid', gap: 28, alignContent: 'start' }}>
            <div>
              <h2 className="h3-label">{c.overview}</h2>
              <p className="case-overview">{p.outcome}</p>
            </div>
            <div>
              <h2 className="h3-label">{c.stack}</h2>
              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>{p.stack.map((s) => <li className="tag" key={s}>{s}</li>)}</ul>
            </div>
            {p.url ? <a className="link-ghost" href={p.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--urban-navy)' }}><span className="ltr">{p.url.replace(/^https?:\/\/(www\.)?/, '')}</span><Arrow size={16} /></a> : null}
          </div>
        </div>
        {p.gallery.length ? (
          <div className="container" style={{ marginTop: 'clamp(48px,7vw,96px)' }} data-reveal>
            <h2 className="h3-label">{c.gallery}</h2>
            <div className={`case-gallery case-gallery--${Math.min(p.gallery.length, 3)}${p.gallery.some((g) => g.includes('mobile')) ? ' case-gallery--phone' : ''}`}>
              {p.gallery.map((g) =>
                g.includes('mobile') ? (
                  <div className="case-phone" key={g}><div className="case-phone__screen"><img src={asset(g)} alt={p.title} loading="lazy" /></div></div>
                ) : (
                  <div className="case-shot" key={g}><img src={asset(g)} alt={p.title} loading="lazy" /></div>
                ),
              )}
            </div>
          </div>
        ) : null}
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
