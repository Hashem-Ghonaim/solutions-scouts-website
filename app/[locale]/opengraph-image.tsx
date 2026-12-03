import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getMessages, locales, type Locale } from '@/lib/i18n';

export const dynamic = 'force-static';
export const alt = 'Solutions Scouts';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

const SYMBOL = [
  ['#FFFFFF', 'M51,159.65c-7.09-6-8.56-16.27-4.07-24.36a22.61,22.61,0,0,1,3.43-4.86Q84.87,94.68,120,59.53c10-10,20.86-10.75,29.32-2.45,7.92,7.77,7.78,19.33-1.57,29-23.32,24.22-47,48.09-70.67,72-5.84,5.9-13,7.85-20.9,4.63A19,19,0,0,1,51,159.65Z'],
  ['#FFFFFF', 'M59.2,242.91c-10.43-5-13.82-18.1-7.8-28a17.29,17.29,0,0,1,2.29-3q51.75-53.6,104-106.69c12.64-12.79,29.61-9.54,34.32,6,2.44,8.07-.2,14.94-5.92,20.78q-43.31,44.2-86.65,88.38c-6.08,6.2-11.9,12.67-18.26,18.57s-13.64,8-21.77,4.13Z'],
  ['#F9C301', 'M159.69,241.34a19.89,19.89,0,0,1-19.35.8,17.93,17.93,0,0,1-8.28-9.14c-3.36-7.69-1.63-14.92,4.22-21q20.1-20.81,40.27-41.51c9.87-10.11,19.81-20.13,29.75-30.16,9.2-9.29,20.4-9.89,28.77-1.6,7.49,7.42,7.09,19.85-1.25,28.43-22.89,23.53-45.76,47.08-69,70.3A25.67,25.67,0,0,1,159.69,241.34Z'],
  ['#F9C301', 'M196.14,74.4c.05-12.91,9.73-22.74,22.46-22.81,12-.07,21.76,10.11,21.63,22.62-.13,13-9.81,22.77-22.48,22.7C205.42,96.83,196.1,87.12,196.14,74.4Z'],
];

export default async function OG({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const m = getMessages(locale);
  const dir = join(process.cwd(), 'app', 'fonts');
  const [poppins, plex] = await Promise.all([readFile(join(dir, 'Poppins-Bold.ttf')), readFile(join(dir, 'IBMPlexSansArabic-Bold.ttf'))]);
  const rtl = locale === 'ar';
  const side = rtl ? { left: -120 } : { right: -120 };
  const side2 = rtl ? { left: 120 } : { right: 120 };
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'linear-gradient(150deg, #1B2130 0%, #111a2d 50%, #192847 100%)', color: '#fff', fontFamily: rtl ? 'Plex' : 'Poppins', position: 'relative' }}>
        <div style={{ position: 'absolute', ...side, top: 120, width: 640, height: 110, borderRadius: 999, background: '#F9C301', transform: `rotate(${rtl ? 45 : -45}deg)` }} />
        <div style={{ position: 'absolute', ...side2, top: 330, width: 520, height: 110, borderRadius: 999, border: '3px solid rgba(255,255,255,.18)', transform: `rotate(${rtl ? 45 : -45}deg)` }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, alignSelf: rtl ? 'flex-end' : 'flex-start' }}>
          <svg width="88" height="88" viewBox="44 49 200 200">{SYMBOL.map(([f, d], i) => <path key={i} fill={f} d={d} />)}</svg>
          <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Poppins', fontSize: 34, lineHeight: 1.05 }}>
            <span>Solutions</span><span style={{ color: '#C9CCD2', fontSize: 34 }}>Scouts</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: rtl ? 'flex-end' : 'flex-start', fontSize: 88, lineHeight: rtl ? 1.4 : 1.05, letterSpacing: rtl ? 0 : -3 }}>
          {[m.slogan.line1, m.slogan.line2].map((line, li) => (
            <div key={li} style={{ display: 'flex', gap: rtl ? 20 : 22, color: li ? '#F9C301' : '#fff' }}>
              {(rtl ? line.replace(/[.،,]$/, '') : line).split(' ').map((w, i) => <span key={i}>{w}</span>)}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Poppins', data: poppins, weight: 700 }, { name: 'Plex', data: plex, weight: 700 }] },
  );
}
