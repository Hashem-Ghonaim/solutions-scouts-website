'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { Locale, Messages } from '@/lib/i18n';
import ContactForm from './ContactForm';
import { Close } from './Icons';

export default function ContactModal({ locale, t, closeLabel }: { locale: Locale; t: Messages['contact']; closeLabel: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const open = () => {
      // on the contact page itself, just focus the form
      if (pathname?.endsWith('/contact')) {
        document.querySelector<HTMLInputElement>('main form input')?.focus();
        return;
      }
      setKey((k) => k + 1);
      ref.current?.showModal();
      document.body.style.overflow = 'hidden';
      (window as unknown as { __lenis?: { stop: () => void } }).__lenis?.stop();
    };
    window.addEventListener('ss:open-contact', open);
    return () => window.removeEventListener('ss:open-contact', open);
  }, [pathname]);

  const close = () => { ref.current?.close(); };

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={() => { document.body.style.overflow = ''; (window as unknown as { __lenis?: { start: () => void } }).__lenis?.start(); }}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      <div className="modal__panel" data-lenis-prevent>
        <div className="modal__head">
          <h2 id="modal-title">{t.modalTitle}</h2>
          <button type="button" className="modal__close" onClick={close} aria-label={closeLabel}><Close /></button>
        </div>
        <p className="lead" style={{ marginBottom: 28 }}>{t.lead}</p>
        <ContactForm key={key} locale={locale} t={t} />
      </div>
    </dialog>
  );
}
