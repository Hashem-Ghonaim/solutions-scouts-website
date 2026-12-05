import Link from 'next/link';
import type { Locale, Messages } from '@/lib/i18n';
import { HeroComposition, Capsules } from '../Mockups';
import { SectionHead, StartButton, Words } from '../ui';
import { Arrow, serviceIcons } from '../Icons';
import { BrandSymbol } from '../Logo';
import { ProjectCard, YoursCard } from '../ProjectCard';
import { site } from '@/lib/site';

type S = { locale: Locale; m: Messages };

export function Hero({ locale, m }: S) {
  const l1 = m.slogan.line1.split(' ').length;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__pattern" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <Capsules />
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow fade-in" style={{ ['--d' as string]: '0.1s' }}>{m.hero.eyebrow}</span>
          <h1 className="hero__title" id="hero-title">
            <span className="line"><Words text={m.slogan.line1} /></span>
            <span className="line text-yellow"><Words text={m.slogan.line2} start={l1} /></span>
          </h1>
          <p className="hero__sub fade-in" style={{ ['--d' as string]: '0.6s' }}>{m.hero.sub}</p>
          <div className="hero__ctas fade-in" style={{ ['--d' as string]: '0.75s' }}>
            <StartButton locale={locale} label={m.hero.cta1} className="btn btn--lg" />
            <Link href={`/${locale}/work`} className="btn btn--outline btn--lg">{m.hero.cta2}</Link>
          </div>
          <ul className="trust fade-in" style={{ ['--d' as string]: '0.9s' }}>
            {m.hero.trust.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <HeroComposition m={m.hero.mock} />
      </div>
      <div className="scroll-cue" aria-hidden="true"><span className="scroll-cue__track" />{m.hero.scroll}</div>
    </section>
  );
}

export function Positioning({ m }: S) {
  const key = /scouting|بالاستكشاف/;
  return (
    <section className="section section--light cut-top" aria-labelledby="pos-title">
      <div className="container">
        <h2 id="pos-title" className="eyebrow" data-reveal style={{ marginBottom: 32 }}>{m.positioning.eyebrow}</h2>
        <p className="statement" data-scroll-words>
          {m.positioning.text.split(' ').map((w, i) => (
            <span key={i}><span className={`sw ${key.test(w) ? 'hl' : ''}`}>{w}</span>{' '}</span>
          ))}
        </p>
        <div className="stmt-meta" data-reveal>
          <span className="stmt-sig"><BrandSymbol tone="color-light" />{m.slogan.line1} {m.slogan.line2}</span>
        </div>
      </div>
    </section>
  );
}

export function Services({ locale, m }: S) {
  return (
    <section className="section section--dark" aria-labelledby="svc-title">
      <div className="container">
        <SectionHead eyebrow={m.services.eyebrow} title={m.services.title} lead={m.services.lead} id="svc-title" split />
        <div className="cards-3">
          {m.services.items.map((s, i) => {
            const Icon = serviceIcons[i];
            return (
              <article className="card" data-tilt data-reveal key={s.title} style={{ ['--i' as string]: i }}>
                <span className="card__num" aria-hidden="true">0{i + 1}</span>
                <span className="card__icon"><Icon /></span>
                <h3 className="card__title">{s.title}</h3>
                <p className="card__body">{s.body}</p>
                <ul className="card__tags">{s.tags.map((t) => <li className="tag" key={t}>{t}</li>)}</ul>
                <div className="card__foot">
                  <Link href={`/${locale}/services/${s.slug}`} className="link-ghost">{m.common.learnMore}<span className="sr-only">: {s.title}</span><Arrow size={16} /></Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Process({ locale, m, withLink = true }: S & { withLink?: boolean }) {
  const steps = m.process.steps;
  return (
    <section className="section section--asphalt" aria-labelledby="proc-title">
      <div className="container process">
        <div className="process__aside">
          <span className="eyebrow" data-reveal>{m.process.eyebrow}</span>
          <h2 className="h2" id="proc-title" data-reveal>{m.process.title}</h2>
          <p className="lead" data-reveal>{m.process.lead}</p>
          <div className="process__big" aria-hidden="true"><b data-process-num>01</b><span>/ 0{steps.length}</span></div>
          {withLink && <div data-reveal><Link href={`/${locale}/process`} className="link-ghost">{m.common.learnMore}<Arrow size={16} /></Link></div>}
        </div>
        <ol className="track" data-process>
          <span className="track__line" aria-hidden="true"><span className="track__fill" /></span>
          <span className="track__runner" aria-hidden="true"><BrandSymbol /></span>
          {steps.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step__dot" aria-hidden="true" />
              <span className="step__n">0{i + 1}</span>
              <h3 className="step__t">{s.title}</h3>
              <p className="step__b">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Work({ locale, m }: S) {
  return (
    <section className="section section--light" aria-labelledby="work-title" style={{ overflow: 'hidden' }}>
      <div className="container">
        <SectionHead eyebrow={m.work.eyebrow} title={m.work.title} lead={m.work.lead} id="work-title" split />
      </div>
      <div className="carousel" data-carousel>
        <div className="carousel__track" tabIndex={0} role="region" aria-label={m.work.title}>
          {m.work.projects.slice(0, 6).map((p, i) => <ProjectCard key={p.slug} p={p} locale={locale} cta={m.common.viewCase} live={m.work.case.live} i={i % 3} />)}
          <YoursCard locale={locale} y={m.work.yours} i={2} />
        </div>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32, gap: 16, flexWrap: 'wrap' }}>
          <div className="carousel__ctrl">
            <button type="button" className="round-btn" data-prev aria-label={m.common.prev}><Arrow className="" style={{ transform: 'scaleX(-1)' }} /></button>
            <button type="button" className="round-btn" data-next aria-label={m.common.next}><Arrow className="" /></button>
            <span className="drag-hint">{m.common.dragHint}</span>
          </div>
          <Link href={`/${locale}/work`} className="link-ghost" style={{ color: 'var(--urban-navy)' }}>{m.common.seeAll}<Arrow size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

export function Why({ m }: S) {
  return (
    <section className="section section--dark" aria-labelledby="why-title">
      <div className="container why">
        <div className="why__aside" style={{ display: 'grid', gap: 20 }}>
          <span className="eyebrow" data-reveal>{m.why.eyebrow}</span>
          <h2 className="h2" id="why-title" data-reveal>{m.why.title}</h2>
          <p className="lead" data-reveal>{m.why.lead}</p>
        </div>
        <ol className="why__list">
          {m.why.items.map((t, i) => (
            <li className="reason" key={i} data-reveal>
              <span className="reason__n">0{i + 1}</span>
              <p className="reason__t">{t}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Marquee({ m }: S) {
  const group = (hidden: boolean) => (
    <ul className="marquee__group" aria-hidden={hidden || undefined}>
      {m.marquee.items.map((t) => <li className="marquee__item" key={t}>{t}</li>)}
    </ul>
  );
  return (
    <section className="marquee" aria-label={m.marquee.label}>
      <div className="marquee__row">{group(false)}{group(true)}</div>
    </section>
  );
}

export function Stats({ m }: S) {
  if (!site.flags.showStats) return null;
  return (
    <section className="section section--white" aria-label={m.stats.eyebrow}>
      <div className="container">
        <span className="eyebrow" data-reveal style={{ marginBottom: 32 }}>{m.stats.eyebrow}</span>
        <dl className="stats">
          {m.stats.items.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd><b><span data-count={s.value}>{s.value}</span>{s.suffix}</b><span style={{ display: 'block' }}>{s.label}</span></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

type Testimonial = { quote: string; name: string; role: string };
export function Testimonials({ m }: S) {
  const items = m.testimonials.items as unknown as Testimonial[];
  if (!site.flags.showTestimonials || !items.length) return null;
  return (
    <section className="section section--dark" aria-labelledby="t-title">
      <div className="container">
        <SectionHead eyebrow={m.testimonials.eyebrow} title={m.testimonials.title} id="t-title" />
        <div className="cards-3">
          {items.map((t) => (
            <figure className="card" key={t.name}>
              <blockquote className="card__body" style={{ margin: 0, fontSize: '1.125rem', color: '#fff' }}>“{t.quote}”</blockquote>
              <figcaption><b>{t.name}</b><span className="muted" style={{ display: 'block' }}>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ m }: S) {
  return (
    <section className="section section--light" aria-labelledby="faq-title">
      <div className="container faq">
        <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <span className="eyebrow" data-reveal>{m.faq.eyebrow}</span>
          <h2 className="h2" id="faq-title" data-reveal style={{ color: 'var(--urban-navy)' }}>{m.faq.title}</h2>
        </div>
        <div>
          {m.faq.items.map((f, i) => (
            <details className="acc" key={i} name="faq" data-reveal open={i === 0}>
              <summary>{f.q}<span className="acc__icon" aria-hidden="true" /></summary>
              <div className="acc__body"><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ locale, m }: S) {
  return (
    <section className="section section--yellow cta cut-top" aria-labelledby="cta-title" style={{ paddingBottom: 'calc(var(--section-y) + var(--cut))' }}>
      <div className="cta__bg" aria-hidden="true" />
      <div className="container cta__inner">
        <BrandSymbol tone="mono-light" className="cta__sym" />
        <h2 className="cta__title" id="cta-title" data-reveal>{m.cta.title}</h2>
        <p className="cta__body" data-reveal>{m.cta.body}</p>
        <div data-reveal><StartButton locale={locale} label={m.cta.button} className="btn btn--dark btn--lg" /></div>
      </div>
    </section>
  );
}
