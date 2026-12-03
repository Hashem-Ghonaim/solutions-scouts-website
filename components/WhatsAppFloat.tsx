'use client';

import { usePathname } from 'next/navigation';
import { WhatsApp } from './Icons';

export default function WhatsAppFloat({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  if (pathname?.endsWith('/contact')) return null;
  return (
    <a className="wa" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <WhatsApp />
    </a>
  );
}
