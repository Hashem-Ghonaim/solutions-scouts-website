import Link from 'next/link';
import type { Locale, Messages } from '@/lib/i18n';
import { site } from '@/lib/site';
import { BrandSymbol, Logo } from './Logo';
import { isPlaceholder } from '@/lib/site';
import LangLabel from './LangLabel';

export default function Footer({ locale, m }: { locale: Locale; m: Messages }) {
  const f = m.footer;
  const L = (p: string) => `/${locale}${p}`;
  const other: Locale = locale === 'ar' ? 'en' : 'ar';
  return (
    <footer className="footer cut-top">
      <BrandSymbol tone="mono-dark" className="footer__bg" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link href={L('')} aria-label={m.nav.logoLabel}><Logo /></Link>
            <p className="footer__slogan">{m.slogan.line1}<br /><span className="text-yellow">{m.slogan.line2}</span></p>
            <p className="muted" style={{ fontSize: '0.95rem' }}>{f.tagline}</p>
          </div>
          <div className="footer__col">
            <h3>{f.explore}</h3>
            <ul>
              <li><Link href={L('/work')}>{m.nav.work}</Link></li>
              <li><Link href={L('/blog')}>{locale === 'ar' ? 'المدونة' : 'Blog'}</Link></li>
              <li><Link href={L('/process')}>{m.nav.process}</Link></li>
              <li><Link href={L('/about')}>{m.nav.about}</Link></li>
              <li><Link href={L('/contact')}>{m.nav.contact}</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h3>{f.services}</h3>
            <ul>
              {m.servicesPage.blocks.map((b) => <li key={b.slug}><Link href={L(`/services/${b.slug}`)}>{b.title}</Link></li>)}
            </ul>
          </div>
          <div className="footer__col">
            <h3>{f.contact}</h3>
            <ul>
              <li>{isPlaceholder(site.email) ? <span className="todo">{site.email}</span> : <a href={`mailto:${site.email}`} className="ltr">{site.email}</a>}</li>
              <li>{isPlaceholder(site.whatsapp) ? <span className="todo">{site.whatsapp}</span> : <a href={`https://wa.me/${site.whatsapp}`} className="ltr">{site.whatsappDisplay}</a>}</li>
            </ul>
            <h3 style={{ marginTop: 28 }}>{f.social}</h3>
            <div className="socials">
              {site.social.map((s) => <a key={s.name} href={s.href} aria-label={s.name} target="_blank" rel="noopener noreferrer">{s.name}</a>)}
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>{f.copyright}</span>
          <nav aria-label="Legal">
            <Link href={L('/privacy')} className="link-ghost">{f.privacy}</Link>
            <a href={locale === 'ar' ? 'https://morphivehub.com' : 'https://morphivehub.com/en'} className="link-ghost">{locale === 'ar' ? 'جزء من مورفايف' : 'Part of Morphive'}</a>
            <Link href={`/${other}`} hrefLang={other} lang={other} className="lang-toggle"><LangLabel to={other} /></Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
