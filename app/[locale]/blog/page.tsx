import Link from 'next/link';
import { getMessages, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { blogUi, getPosts } from '@/lib/blog';
import { PageHero } from '@/components/ui';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return buildMetadata(locale, 'work', '/blog', { title: blogUi[locale].metaTitle, description: blogUi[locale].lead });
}

export default async function BlogPage({ params }: P) {
  const { locale } = await params;
  const m = getMessages(locale);
  const t = blogUi[locale];
  return (
    <>
      <PageHero eyebrow={t.nav} title={t.title} lead={t.lead} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { label: t.nav }]} />
      <section className="section section--white cut-top">
        <div className="container prose">
          {getPosts(locale).map((p) => (
            <article key={p.slug}>
              <h2><Link href={`/${locale}/blog/${p.slug}`}>{p.title}</Link></h2>
              <p>{p.description}</p>
              <p><Link href={`/${locale}/blog/${p.slug}`} style={{ textDecoration: 'underline' }}>{t.read}</Link></p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
