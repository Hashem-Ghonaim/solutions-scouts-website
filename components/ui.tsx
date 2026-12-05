import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { Arrow } from './Icons';
import { Capsules } from './Mockups';

export function SectionHead({ eyebrow, title, lead, id, split = false, children }: { eyebrow: string; title: string; lead?: string; id?: string; split?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`section-head ${split ? 'section-head--split' : ''}`}>
      <div style={{ display: 'grid', gap: 20 }}>
        <span className="eyebrow" data-reveal>{eyebrow}</span>
        <h2 className="h2" id={id} data-reveal style={{ ['--i' as string]: 1 }}>{title}</h2>
      </div>
      {(lead || children) && (
        <div style={{ display: 'grid', gap: 24 }} data-reveal>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
      )}
    </div>
  );
}

/** Splits a line into masked words for the CSS word reveal.
 *  Runs of Latin words/numbers are kept together in one LTR group, so English
 *  names inside Arabic headings (e.g. "Morphive Hub") keep their order. */
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.replace(/[⁦-⁩]/g, '').split(' ').filter(Boolean);
  const isLatin = (w: string) => !/[؀-ۿ]/.test(w);
  const groups: { ltr: boolean; words: string[] }[] = [];
  for (const w of words) {
    const ltr = isLatin(w);
    const last = groups[groups.length - 1];
    if (last && last.ltr && ltr) last.words.push(w);
    else groups.push({ ltr, words: [w] });
  }
  let i = start;
  const word = (w: string) => {
    const n = i++;
    return (
      <span key={n}>
        <span className="w"><span style={{ ['--i' as string]: n }}>{w}</span></span>{' '}
      </span>
    );
  };
  return (
    <>
      {groups.map((g, gi) =>
        g.ltr && g.words.length > 1 ? (
          <span key={`g${gi}`} dir="ltr" style={{ display: 'inline-block', unicodeBidi: 'isolate' }}>{g.words.map(word)}</span>
        ) : (
          g.words.map(word)
        ),
      )}
    </>
  );
}

export function StartButton({ locale, label, className = 'btn', size = 18 }: { locale: Locale; label: string; className?: string; size?: number }) {
  return (
    <Link href={`/${locale}/contact`} className={className} data-open-contact>
      {label}<Arrow size={size} />
    </Link>
  );
}

export function PageHero({ eyebrow, title, lead, crumbs, children }: { eyebrow: string; title: string; lead?: string; crumbs?: { href?: string; label: string }[]; children?: React.ReactNode }) {
  return (
    <section className="phero">
      <Capsules variant="page" />
      <div className="container phero__inner">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="fade-in" style={{ ['--d' as string]: '0.1s' }}>
            <ol className="crumbs">
              {crumbs.map((c, i) => <li key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
            </ol>
          </nav>
        )}
        <span className="eyebrow fade-in" style={{ ['--d' as string]: '0.15s' }}>{eyebrow}</span>
        <h1 className="h1"><Words text={title} start={2} /></h1>
        {lead && <p className="lead fade-in" style={{ ['--d' as string]: '0.55s' }}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }} />;
}
