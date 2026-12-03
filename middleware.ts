import { NextResponse, type NextRequest } from 'next/server';

const locales = ['ar', 'en'];
const COOKIE = 'NEXT_LOCALE';

function detect(req: NextRequest): string {
  const fromCookie = req.cookies.get(COOKIE)?.value;
  if (fromCookie && locales.includes(fromCookie)) return fromCookie;
  const accept = req.headers.get('accept-language') || '';
  const primary = accept.split(',')[0]?.trim().toLowerCase() || '';
  return primary.startsWith('ar') ? 'ar' : 'en';
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const seg = pathname.split('/')[1];
  if (locales.includes(seg)) {
    const res = NextResponse.next();
    if (req.cookies.get(COOKIE)?.value !== seg) {
      res.cookies.set(COOKIE, seg, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
    }
    return res;
  }
  const url = req.nextUrl.clone();
  url.pathname = `/${detect(req)}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!api|_next|brand|fonts|favicon|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|.*\..*).*)'],
};
