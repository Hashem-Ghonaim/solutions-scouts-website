import { getMessages, type Locale } from '@/lib/i18n';
import { buildMetadata, breadcrumbLd } from '@/lib/seo';
import { isPlaceholder, site, whatsappLink } from '@/lib/site';
import { JsonLd, PageHero } from '@/components/ui';
import ContactForm from '@/components/ContactForm';
import { Clock, Mail, Pin, WhatsApp } from '@/components/Icons';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) { const { locale } = await params; return buildMetadata(locale, 'contact', '/contact'); }

function Val({ v, children }: { v: string; children?: React.ReactNode }) {
  return isPlaceholder(v) ? <span className="todo">{v}</span> : <>{children ?? v}</>;
}

export default async function ContactPage({ params }: P) {
  const { locale } = await params;
  const m = getMessages(locale);
  const c = m.contact;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, url: `${site.url}/${locale}` }, { name: m.nav.contact, url: `${site.url}/${locale}/contact` }])} />
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} crumbs={[{ href: `/${locale}`, label: m.nav.home }, { label: m.nav.contact }]} />
      <section className="section section--dark cut-top">
        <div className="container contact">
          <div data-reveal><ContactForm locale={locale} t={c} /></div>
          <aside className="side" data-reveal style={{ ['--i' as string]: 1 }}>
            <div className="side__item"><span className="side__ic"><Mail /></span><div><small>{c.side.email}</small><b><Val v={site.email}><a href={`mailto:${site.email}`} className="ltr">{site.email}</a></Val></b></div></div>
            <div className="side__item"><span className="side__ic"><WhatsApp size={20} /></span><div><small>{c.side.whatsapp}</small><b><Val v={site.whatsapp}><span className="ltr">{site.whatsappDisplay}</span></Val></b></div></div>
            <div className="side__item"><span className="side__ic"><Pin /></span><div><small>{c.side.location}</small><b><Val v={site.address[locale]} /></b></div></div>
            <div className="side__item"><span className="side__ic"><Clock /></span><div><small>{c.side.hours}</small><b>{c.side.hoursValue}</b></div></div>
            <a className="btn" href={whatsappLink(m.common.whatsappText)} target="_blank" rel="noopener noreferrer" style={{ marginTop: 12 }}>
              <WhatsApp size={20} />{c.side.chat}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
