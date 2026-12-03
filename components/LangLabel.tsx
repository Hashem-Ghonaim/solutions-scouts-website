import type { Locale } from '@/lib/i18n';

/** Flags drawn as SVG: emoji flags don't render on Windows. */
function FlagEG() {
  return (
    <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#CE1126" />
      <rect y="13.33" width="30" height="6.67" fill="#000" />
      <path d="M15 7.6c-1.3 0-2 .9-2 1.9v2.3h4V9.5c0-1-.7-1.9-2-1.9Z" fill="#C09300" />
    </svg>
  );
}

function FlagUS() {
  const stripes = Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * (20 / 6.5)} width="38" height={20 / 13} fill="#B22234" />);
  return (
    <svg className="flag" viewBox="0 0 38 20" aria-hidden="true">
      <rect width="38" height="20" fill="#fff" />
      {stripes}
      <rect width="15.2" height="10.77" fill="#3C3B6E" />
      {[2.5, 5.4, 8.3].flatMap((y) => [2.5, 6.3, 10.1, 13].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r=".7" fill="#fff" />))}
    </svg>
  );
}

/** Shows the language you switch TO: "العربية" + Egypt on English pages, "EN" + USA on Arabic pages. */
export default function LangLabel({ to }: { to: Locale }) {
  return to === 'ar' ? (
    <><span className="lang-word lang-word--ar" lang="ar">العربية</span><FlagEG /></>
  ) : (
    <><span className="lang-word" lang="en">EN</span><FlagUS /></>
  );
}
