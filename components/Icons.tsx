import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size = 20): SVGProps<SVGSVGElement> => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
});

export const Arrow = ({ size, className = 'arrow', ...p }: P) => (
  <svg {...base(size)} className={className} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUpRight = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const Check = ({ size = 14, ...p }: P) => (
  <svg {...base(size)} strokeWidth={2.4} {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const Close = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Mail = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>
);
export const Pin = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const Clock = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const Search = ({ size = 12, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4-4" /></svg>
);
export const WhatsApp = ({ size = 26, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);

/* service icons: navy outline with a restrained yellow accent, 1.75 stroke */
export const IconWebsite = (p: P) => (
  <svg viewBox="0 0 32 32" fill="none" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <rect x="3.5" y="5.5" width="25" height="21" rx="3.5" stroke="#fff" />
    <path d="M3.5 11h25" stroke="#fff" />
    <circle cx="7.5" cy="8.3" r=".6" fill="#F9C301" stroke="#F9C301" />
    <path d="M8 16.5h9M8 20.5h6" stroke="#fff" />
    <path d="m21 21.5 4-4.5" stroke="#F9C301" strokeWidth={2.6} />
  </svg>
);
export const IconSystem = (p: P) => (
  <svg viewBox="0 0 32 32" fill="none" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <rect x="4" y="4" width="10" height="10" rx="2.5" stroke="#fff" />
    <rect x="18" y="4" width="10" height="10" rx="2.5" stroke="#fff" />
    <rect x="4" y="18" width="10" height="10" rx="2.5" stroke="#fff" />
    <path d="M19 27l8-8" stroke="#F9C301" strokeWidth={2.6} />
    <circle cx="26.5" cy="26.5" r=".9" fill="#F9C301" stroke="#F9C301" />
  </svg>
);
export const IconApps = (p: P) => (
  <svg viewBox="0 0 32 32" fill="none" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <circle cx="8" cy="9" r="3.5" stroke="#fff" />
    <circle cx="24" cy="9" r="3.5" stroke="#fff" />
    <circle cx="8" cy="23" r="3.5" stroke="#fff" />
    <path d="M11.5 9h9M8 12.5v7" stroke="#fff" />
    <path d="M13 26l11-11" stroke="#F9C301" strokeWidth={2.6} />
  </svg>
);
export const IconCare = (p: P) => (
  <svg viewBox="0 0 32 32" fill="none" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <path d="M16 4 6 8v7c0 6.5 4.3 11 10 13 5.7-2 10-6.5 10-13V8L16 4Z" stroke="#fff" />
    <path d="m12 16.5 3 3 6.5-7" stroke="#F9C301" strokeWidth={2.4} />
  </svg>
);
export const serviceIcons = [IconWebsite, IconSystem, IconApps];

/* value icons */
export const valueIcons = [
  (p: P) => (<svg viewBox="0 0 24 24" fill="none" stroke="#F9C301" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden width={24} height={24} {...p}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4" /><path d="M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5" /></svg>),
  (p: P) => (<svg viewBox="0 0 24 24" fill="none" stroke="#F9C301" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden width={24} height={24} {...p}><path d="M12 3 5 6v6c0 4.4 2.9 7.6 7 9 4.1-1.4 7-4.6 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4.5" /></svg>),
  (p: P) => (<svg viewBox="0 0 24 24" fill="none" stroke="#F9C301" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden width={24} height={24} {...p}><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5Z" /><path d="M8.5 10h.01M12 10h.01M15.5 10h.01" /></svg>),
  (p: P) => (<svg viewBox="0 0 24 24" fill="none" stroke="#F9C301" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden width={24} height={24} {...p}><path d="M5 19 19 5M19 5h-7M19 5v7" /></svg>),
];
