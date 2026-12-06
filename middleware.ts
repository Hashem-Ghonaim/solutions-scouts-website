import { NextResponse, type NextRequest } from 'next/server';

const locales = ['ar', 'en'];
const COOKIE = 'NEXT_LOCALE';

// Runs only for paths without a locale (e.g. "/" or "/work"), so normal page views are served
// straight from the CDN with no middleware invocation. The chosen locale is remembered by a
// cookie that the page itself sets (see app/[locale]/layout.tsx).
export function middleware(req: NextRequest) {
  const fromCookie = req.cookies.get(COOKIE)?.value;
  const locale = fromCookie && locales.includes(fromCookie) ? fromCookie : 'en';
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${req.nextUrl.pathname === '/' ? '' : req.nextUrl.pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!(?:ar|en)(?:/|$)|api|_next|brand|fonts|favicon|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|.*\\..*).*)'],
};
