import NotFound from '../not-found';
import { buildMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';

// Static 404 per locale, used by the GitHub Pages preview (out/404.html redirects here).
export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return { ...buildMetadata(locale, 'notFound', '/404'), robots: { index: false } };
}
export default function NotFoundPage() {
  return <NotFound />;
}
