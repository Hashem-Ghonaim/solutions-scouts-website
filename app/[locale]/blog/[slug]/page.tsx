import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getMessages, locales, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { blogDate, blogSlugs, blogUi, getPosts } from '@/lib/blog';
import { site } from '@/lib/site';
import { JsonLd, PageHero } from '@/components/ui';
import { FinalCta } from '@/components/sections/Home';

type P = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => blogSlugs.map((slug) => ({ locale, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const p = getPosts(locale).find((x) => x.slug === slug);
  if (!p) return {};
  return buildMetadata(locale, 'work', `/blog/${slug}`, { title: `${p.title} | Solution Scouts`, description: p.description });
}

const linkStyle = { textDecoration: 'underline' } as const;

/** [text](url) → link. Paths starting with "/" stay on this site in the current language. */
function inline(text: string, locale: Locale) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const [, label, href] = link;
    return href.startsWith('/')
      ? <Link key={i} href={`/${locale}${href}`} style={linkStyle}>{label}</Link>
      : <a key={i} href={href} target="_blank" rel="noopener" style={linkStyle}>{label}</a>;
  });
}

function Body({ text, locale }: { text: string; locale: Locale }) {
  return text.split(/\n(?=## )|\n\n/).filter(Boolean).flatMap((block, i) => {
    const lines = block.trim().split('\n');
    const out = [];
    if (lines[0].startsWith('## ')) out.push(<h2 key={`h${i}`}>{lines.shift()!.slice(3)}</h2>);
    if (!lines.length) return out;
    out.push(
      lines[0].startsWith('- ')
        ? <ul key={i}>{lines.map((l) => <li key={l}>{inline(l.slice(2), locale)}</li>)}</ul>
        : <p key={i}>{inline(lines.join(' '), locale)}</p>,
    );
    return out;
  });
}

export default async function BlogPost({ params }: P) {
  const { locale, slug } = await params;
  const m = getMessages(locale);
  const t = blogUi[locale];
  const list = getPosts(locale);
  const idx = list.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = list[idx];
  const more = [1, 2, 3].map((n) => list[(idx + n) % list.length]);
  const url = `${site.url}/${locale}/blog/${slug}`;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, url: `${site.url}/${locale}` }, { name: t.nav, url: `${site.url}/${locale}/blog` }, { name: p.title, url }])} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description,
        datePublished: blogDate, inLanguage: locale, mainEntityOfPage: url,
        image: `${site.url}/${locale}/opengraph-image`,
        author: { '@type': 'Person', name: t.author, url: t.authorUrl },
        publisher: { '@type': 'Organization', name: 'Solution Scouts', url: site.url },
      }} />
      <PageHero eyebrow={t.nav} title={p.title} lead={p.description} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { href: `/${locale}/blog`, label: t.nav }, { label: p.title }]} />
      <section className="section section--white cut-top">
        <article className="container prose">
          <Body text={p.body} locale={locale} />
          <p className="notice">{t.by} <a href={t.authorUrl} target="_blank" rel="author noopener" style={linkStyle}>{t.author}</a> · {t.role}</p>
          <h2>{t.more}</h2>
          <ul>{more.map((x) => <li key={x.slug}><Link href={`/${locale}/blog/${x.slug}`} style={linkStyle}>{x.title}</Link></li>)}</ul>
        </article>
      </section>
      <FinalCta locale={locale} m={m} />
    </>
  );
}
