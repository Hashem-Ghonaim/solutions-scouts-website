/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== 'production';

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com https://vitals.vercel-insights.com",
  'frame-src https://challenges.cloudflare.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

// STATIC_EXPORT=1 builds a static preview for GitHub Pages (no middleware, API or headers).
const isExport = process.env.STATIC_EXPORT === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = isExport
  ? { reactStrictMode: true, output: 'export', basePath, trailingSlash: true, images: { unoptimized: true } }
  : {
      reactStrictMode: true,
      poweredByHeader: false,
      images: { formats: ['image/avif', 'image/webp'] },
      async headers() {
        // Images in /public keep stable names, so cache them in the browser for a day and let the CDN
        // refresh them in the background for a week: repeat visits stop hitting Vercel for every image.
        const assetCache = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }];
        return [
          { source: '/:path*', headers: securityHeaders },
          { source: '/work/:path*', headers: assetCache },
          { source: '/brand/:path*', headers: assetCache },
        ];
      },
    };

export default nextConfig;
