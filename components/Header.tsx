'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Locale, Messages } from '@/lib/i18n';
import { Logo } from './Logo';
import { Arrow, Close } from './Icons';

export default function Header({ locale, nav }: { locale: Locale; nav: Messages['nav'] }) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const links = [
    { href: '/services', label: nav.services },
    { href: '/work', label: nav.work },
    { href: '/process', label: nav.process },
    { href: '/about', label: nav.about },
    { href: '/contact', label: nav.contact },
  ];
  const other: Locale = locale === 'ar' ? 'en' : 'ar';
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, '');
  const switchHref = `/${other}${rest}`;
  const isCurrent = (h: string) => pathname === `/${locale}${h}` || pathname.startsWith(`/${locale}${h}/`);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('ss:open-contact', close);
    return () => window.removeEventListener('ss:open-contact', close);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (open) closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) { setOpen(false); btnRef.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const LangToggle = (
    <Link href={switchHref} className="lang-toggle" hrefLang={other} lang={other} aria-label={nav.langLabel} prefetch={false}>
      <span className={locale === 'en' ? 'on' : ''}>EN</span><span className="sep">/</span><span className={locale === 'ar' ? 'on' : ''}>عربي</span>
    </Link>
  );

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <Link href={`/${locale}`} className="header__logo" aria-label={nav.logoLabel}>
            <Logo />
          </Link>
          <nav className="header__nav" aria-label={nav.primary}>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={`/${locale}${l.href}`} className="nav-link" aria-current={isCurrent(l.href) ? 'page' : undefined}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header__actions">
            {LangToggle}
            <Link href={`/${locale}/contact`} className="btn btn--sm header__cta" data-open-contact>
              {nav.start}<Arrow size={18} />
            </Link>
            <button ref={btnRef} type="button" className="menu-btn" aria-expanded={open} aria-controls="mmenu" aria-label={nav.menu} onClick={() => setOpen(true)}>
              <span className="menu-btn__lines"><span /><span /></span>
            </button>
          </div>
        </div>
      </header>

      <div id="mmenu" data-lenis-prevent className={`mmenu ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label={nav.menu} aria-hidden={!open} inert={!open ? true : undefined}>
        <span className="mmenu__accent" aria-hidden="true" />
        <span className="mmenu__accent mmenu__accent--2" aria-hidden="true" />
        <div className="mmenu__top">
          <Link href={`/${locale}`} aria-label={nav.logoLabel}><Logo /></Link>
          <button ref={closeRef} type="button" className="mmenu__close" aria-label={nav.close} onClick={() => { setOpen(false); btnRef.current?.focus(); }}>
            <Close />
          </button>
        </div>
        <nav className="mmenu__links" aria-label={nav.primary}>
          {[{ href: '', label: nav.home }, ...links].map((l, i) => (
            <Link key={l.href} href={`/${locale}${l.href}`} style={{ ['--i' as string]: i }} aria-current={(l.href ? isCurrent(l.href) : pathname === `/${locale}`) ? 'page' : undefined}>
              <small className="ltr">0{i + 1}</small>{l.label}
            </Link>
          ))}
        </nav>
        <div className="mmenu__foot">
          {LangToggle}
          <Link href={`/${locale}/contact`} className="btn" data-open-contact>{nav.start}<Arrow size={18} /></Link>
        </div>
      </div>
    </>
  );
}
