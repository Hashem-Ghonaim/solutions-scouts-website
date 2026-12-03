/**
 * Brand logo, built from the master SVG paths (ICON & LOGO / SVG / Artboard 5-7).
 * Wordmark kept exactly as in the master files ("Solutions" / "Scouts", IBM Plex).
 * Variants follow the brand rules: full colour on light, reversed on dark navy,
 * mono where colour is limited, symbol alone for compact spaces.
 */
const P = {
  a: 'M59.2,242.91c-10.43-5-13.82-18.1-7.8-28a17.29,17.29,0,0,1,2.29-3q51.75-53.6,104-106.69c12.64-12.79,29.61-9.54,34.32,6,2.44,8.07-.2,14.94-5.92,20.78q-43.31,44.2-86.65,88.38c-6.08,6.2-11.9,12.67-18.26,18.57s-13.64,8-21.77,4.13Z',
  b: 'M51,159.65c-7.09-6-8.56-16.27-4.07-24.36a22.61,22.61,0,0,1,3.43-4.86Q84.87,94.68,120,59.53c10-10,20.86-10.75,29.32-2.45,7.92,7.77,7.78,19.33-1.57,29-23.32,24.22-47,48.09-70.67,72-5.84,5.9-13,7.85-20.9,4.63A19,19,0,0,1,51,159.65Z',
  c: 'M159.69,241.34a19.89,19.89,0,0,1-19.35.8,17.93,17.93,0,0,1-8.28-9.14c-3.36-7.69-1.63-14.92,4.22-21q20.1-20.81,40.27-41.51c9.87-10.11,19.81-20.13,29.75-30.16,9.2-9.29,20.4-9.89,28.77-1.6,7.49,7.42,7.09,19.85-1.25,28.43-22.89,23.53-45.76,47.08-69,70.3A25.67,25.67,0,0,1,159.69,241.34Z',
  d: 'M196.14,74.4c.05-12.91,9.73-22.74,22.46-22.81,12-.07,21.76,10.11,21.63,22.62-.13,13-9.81,22.77-22.48,22.7C205.42,96.83,196.1,87.12,196.14,74.4Z',
};

type Tone = 'color-light' | 'color-dark' | 'mono-light' | 'mono-dark';

export function BrandSymbol({ tone = 'color-dark', className, title }: { tone?: Tone; className?: string; title?: string }) {
  const base = tone === 'color-light' ? '#192847' : tone === 'color-dark' ? '#FFFFFF' : tone === 'mono-light' ? '#192847' : '#FFFFFF';
  const accent = tone.startsWith('color') ? '#F9C301' : base;
  return (
    <svg viewBox="44 49 200 200" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path className="c1" fill={base} d={P.b} />
      <path className="c2" fill={base} d={P.a} />
      <path className="c3" fill={accent} d={P.c} />
      <path className="c4" fill={accent} d={P.d} />
    </svg>
  );
}

export function Logo({ variant = 'dark', className = '' }: { variant?: 'dark' | 'light'; className?: string }) {
  return (
    <span className={`logo logo--${variant} ${className}`}>
      <BrandSymbol tone={variant === 'dark' ? 'color-dark' : 'color-light'} className="logo__symbol" />
      <span className="logo__word" aria-hidden="true">
        <b>Solutions</b>
        <span>Scouts</span>
      </span>
    </span>
  );
}

/** Rendered when brand files are missing. Kept for parity with the spec. */
export function LogoPlaceholder() {
  return (
    <span className="logo" style={{ outline: '1px dashed #F9C301', padding: 4 }}>
      <span className="logo__word"><b>LOGO</b><span>placeholder</span></span>
    </span>
  );
}
