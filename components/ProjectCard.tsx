import Link from 'next/link';
import type { Locale, Messages } from '@/lib/i18n';
import { ProjectMock } from './Mockups';
import { Arrow } from './Icons';
import { BrandSymbol } from './Logo';

type Project = Messages['work']['projects'][number];

export function ProjectCard({ p, locale, cta, i = 0 }: { p: Project; locale: Locale; cta: string; i?: number }) {
  return (
    <Link href={`/${locale}/work/${p.slug}`} className="pcard" data-reveal data-category={p.category} style={{ ['--i' as string]: i }}>
      <div className="pcard__media">
        <ProjectMock slug={p.slug} />
        <span className="pcard__label">{cta}<Arrow size={16} /></span>
      </div>
      <div className="pcard__body">
        <div className="pcard__meta"><span className="tag">{p.tag}</span></div>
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
