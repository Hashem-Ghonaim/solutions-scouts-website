import Link from 'next/link';
import type { Locale, Messages } from '@/lib/i18n';
import { asset } from '@/lib/site';
import { Arrow, IconWebsite } from './Icons';
import { BrandSymbol } from './Logo';

export type Project = Messages['work']['projects'][number];

export function ProjectLogo({ p, size = 52 }: { p: Project; size?: number }) {
  return (
    <span className={`plogo ${p.logoDark ? 'plogo--dark' : ''}`} style={{ width: size, height: size }}>
      {p.logo ? <img src={asset(p.logo)} alt={p.title} /> : <IconWebsite style={{ width: '60%', height: '60%' }} />}
    </span>
  );
}

export function ProjectCard({ p, locale, cta, live, i = 0 }: { p: Project; locale: Locale; cta: string; live?: string; i?: number }) {
  return (
    <Link href={`/${locale}/work/${p.slug}`} className="pcard" data-reveal data-category={p.category} style={{ ['--i' as string]: i }}>
      <div className="pcard__media">
        <img className="pcard__img" src={asset(p.cover)} alt={p.title} loading="lazy" />
        {p.url && live ? <span className="pcard__live">{live}</span> : null}
        <span className="pcard__label">{cta}<Arrow size={16} /></span>
      </div>
      <div className="pcard__body">
        <div className="pcard__meta"><ProjectLogo p={p} size={44} /><span className="tag">{p.tag}</span></div>
        <h3 className="pcard__title">{p.title}</h3>
        <p className="pcard__outcome">{p.outcome}</p>
      </div>
    </Link>
  );
}

export function YoursCard({ locale, y, i = 0 }: { locale: Locale; y: Messages['work']['yours']; i?: number }) {
  return (
    <Link href={`/${locale}/contact`} className="pcard pcard--yours" data-open-contact data-reveal data-category="all" style={{ ['--i' as string]: i }}>
      <BrandSymbol tone="mono-light" className="yours-art" />
      <span className="tag" style={{ justifySelf: 'start', width: 'fit-content' }}>{y.tag}</span>
      <div style={{ display: 'grid', gap: 12 }}>
        <h3 className="pcard__title" style={{ fontSize: 'clamp(2rem,3.4vw,2.75rem)', fontWeight: 700 }}>{y.title}</h3>
        <p className="pcard__outcome">{y.body}</p>
        <span className="btn btn--dark" style={{ justifySelf: 'start', marginTop: 12 }}>{y.cta}<Arrow size={18} /></span>
      </div>
    </Link>
  );
}
