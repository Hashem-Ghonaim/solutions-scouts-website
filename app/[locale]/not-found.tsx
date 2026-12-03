'use client';

import Link from 'next/link';
import { useLocaleCtx } from '@/components/LocaleContext';
import { Arrow } from '@/components/Icons';
import { Capsules } from '@/components/Mockups';

export default function NotFound() {
  const { locale, notFound: n } = useLocaleCtx();
  return (
    <section className="nf">
      <Capsules variant="page" />
      <div className="container nf__inner">
        <span className="nf__code" aria-hidden="true">{n.code}</span>
        <h1 className="h2">{n.title}</h1>
        <p className="lead">{n.body}</p>
        <div><Link href={`/${locale}`} className="btn btn--lg">{n.cta}<Arrow size={18} /></Link></div>
      </div>
    </section>
  );
}
