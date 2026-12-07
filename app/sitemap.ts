import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { getMessages, locales } from '@/lib/i18n';
import { blogSlugs } from '@/lib/blog';
import { site, staticPaths } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getMessages('en').work.projects.map((p) => `/work/${p.slug}`);
  const posts = ['/blog', ...blogSlugs.map((s) => `/blog/${s}`)];
  return [...staticPaths, ...projects, ...posts].flatMap((path) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${path}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
      alternates: { languages: { ar: `${site.url}/ar${path}`, en: `${site.url}/en${path}` } },
    })),
  );
}
