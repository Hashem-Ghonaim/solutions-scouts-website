'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { Locale, Messages } from '@/lib/i18n';
import { contactSchema } from '@/lib/contact-schema';
import { Arrow } from './Icons';

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'need' | 'message' | 'consent', string>>;

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

export default function ContactForm({ locale, t }: { locale: Locale; t: Messages['contact'] }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!SITE_KEY || document.querySelector('script[data-turnstile]')) return;
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    s.async = true; s.defer = true; s.dataset.turnstile = '1';
    document.head.appendChild(s);
  }, []);

  const id = (n: string) => `${uid}-${n}`;

  function read() {
    const fd = new FormData(formRef.current!);
    return {
      name: String(fd.get('name') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      company: String(fd.get('company') || ''),
      need: fd.getAll('need').map(String),
      budget: String(fd.get('budget') || ''),
      timeline: String(fd.get('timeline') || ''),
      message: String(fd.get('message') || ''),
      consent: fd.get('consent') === 'on',
      locale,
      token: String(fd.get('cf-turnstile-response') || ''),
      website: String(fd.get('website') || ''),
    };
  }

  function validate(data: ReturnType<typeof read>): Errors {
    const r = contactSchema.safeParse(data);
    if (r.success) return {};
    const e: Errors = {};
    for (const issue of r.error.issues) {
      const k = issue.path[0] as keyof Errors;
      if (k in t.errors && !e[k]) e[k] = t.errors[k as keyof typeof t.errors];
    }
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const data = read();
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      const firstKey = Object.keys(e)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1') { setState('error'); setMsg(t.previewNote); return; }
    setState('sending'); setMsg('');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (res.ok) { setState('done'); return; }
      setState('error'); setMsg(res.status === 429 ? t.rateLimited : t.error);
    } catch {
      setState('error'); setMsg(t.error);
    }
  }

  const onBlur = (name: keyof Errors) => () => {
    if (!errors[name]) return;
    const e = validate(read());
    setErrors((prev) => ({ ...prev, [name]: e[name] }));
  };

  if (state === 'done') {
    return (
      <div className="success" role="status" aria-live="polite">
        <svg className="success__check" viewBox="0 0 96 96" fill="none" aria-hidden>
          <circle cx="48" cy="48" r="44" stroke="#F9C301" strokeWidth="3" />
          <path d="m30 49 12 12 25-26" stroke="#F9C301" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3>{t.success}</h3>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => { setState('idle'); }}>{t.again}</button>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] ? <span className="field__err" id={id(`${k}-err`)}>{errors[k]}</span> : null;
  const aria = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? id(`${k}-err`) : undefined });

  return (
    <form ref={formRef} className="form" noValidate onSubmit={onSubmit} action="/api/contact" method="post">
      <div className="form__row">
        <div className="field">
          <input className="field__input" id={id('name')} name="name" autoComplete="name" placeholder=" " required onBlur={onBlur('name')} {...aria('name')} />
          <label className="field__label" htmlFor={id('name')}>{t.fields.name}</label>
          {err('name')}
        </div>
        <div className="field">
          <input className="field__input" id={id('email')} name="email" type="email" autoComplete="email" placeholder=" " required dir="ltr" onBlur={onBlur('email')} {...aria('email')} />
          <label className="field__label" htmlFor={id('email')}>{t.fields.email}</label>
          {err('email')}
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <input
            className="field__input" id={id('phone')} name="phone" type="tel" inputMode="numeric" pattern="[0-9]*" maxLength={15}
            autoComplete="tel" placeholder=" " dir="ltr" required
            onInput={(e) => { const el = e.currentTarget; el.value = el.value.replace(/[^0-9]/g, ''); }}
            onBlur={onBlur('phone')} {...aria('phone')}
          />
          <label className="field__label" htmlFor={id('phone')}>{t.fields.phone}</label>
          {err('phone')}
        </div>
        <div className="field">
          <input className="field__input" id={id('company')} name="company" autoComplete="organization" placeholder=" " />
          <label className="field__label" htmlFor={id('company')}>{t.fields.company}</label>
        </div>
      </div>

      <fieldset className="fieldset" aria-describedby={errors.need ? id('need-err') : undefined}>
        <legend>{t.fields.need}</legend>
        <div className="chips">
          {t.needs.map((n) => (
            <label className="chip-opt" key={n}>
              <input type="checkbox" name="need" value={n} onChange={onBlur('need')} />
              <span>{n}</span>
            </label>
          ))}
        </div>
        {err('need')}
      </fieldset>

      <div className="form__row">
        <div className="field field--select">
          <select className="field__input" id={id('budget')} name="budget" defaultValue="">
            {t.budgets.map((b, i) => <option key={b} value={i === 0 ? '' : b}>{b}</option>)}
          </select>
          <label className="field__label" htmlFor={id('budget')}>{t.fields.budget}</label>
        </div>
        <div className="field field--select">
          <select className="field__input" id={id('timeline')} name="timeline" defaultValue="">
            {t.timelines.map((b, i) => <option key={b} value={i === 0 ? '' : b}>{b}</option>)}
          </select>
          <label className="field__label" htmlFor={id('timeline')}>{t.fields.timeline}</label>
        </div>
      </div>

      <div className="field">
        <textarea className="field__input" id={id('message')} name="message" placeholder=" " rows={5} required onBlur={onBlur('message')} {...aria('message')} />
        <label className="field__label" htmlFor={id('message')}>{t.fields.message}</label>
        {err('message')}
      </div>

      {/* honeypot */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="consent">
        <input type="checkbox" name="consent" onChange={onBlur('consent')} {...aria('consent')} />
        <span>{t.fields.consent}</span>
      </label>
      {err('consent')}

      {SITE_KEY ? <div className="cf-turnstile" data-sitekey={SITE_KEY} data-theme="dark" data-language={locale} /> : null}

      <p className="form__status" role="status" aria-live="polite">{state === 'error' ? msg : ''}</p>
      <button type="submit" className="btn btn--lg form__submit" disabled={state === 'sending'} aria-busy={state === 'sending'}>
        {state === 'sending' ? t.sending : t.submit}<Arrow size={18} />
      </button>
    </form>
  );
}
