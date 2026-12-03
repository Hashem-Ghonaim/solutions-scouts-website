import { getMessages, type Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; return buildMetadata(locale, 'privacy', '/privacy'); }

export default async function PrivacyPage({ params }: P) {
  const { locale } = await params;
  const m = getMessages(locale);
  const p = m.privacy;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.updated} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { label: p.title }]} />
      <section className="section section--white cut-top">
        <div className="container prose">
          {/* TODO(owner): legal review before launch */}
          <p className="notice">{p.review}</p>
          {p.sections.map((s) => (
            <div key={s.h}><h2>{s.h}</h2><p>{s.p}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
