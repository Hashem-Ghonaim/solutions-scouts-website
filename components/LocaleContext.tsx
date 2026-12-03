'use client';

import { createContext, useContext } from 'react';
import type { Locale, Messages } from '@/lib/i18n';

type Ctx = { locale: Locale; notFound: Messages['notFound'] };
const LocaleCtx = createContext<Ctx | null>(null);

export function LocaleProvider({ value, children }: { value: Ctx; children: React.ReactNode }) {
  return <LocaleCtx.Provider value={value}>{children}</LocaleCtx.Provider>;
}

export function useLocaleCtx() {
  const v = useContext(LocaleCtx);
  if (!v) throw new Error('LocaleProvider missing');
  return v;
}
