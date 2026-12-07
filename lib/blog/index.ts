import type { Locale } from '@/lib/i18n';
import { ar } from './ar';
import { en } from './en';

export const blogDate = '2026-12-07';

export const blogSlugs = Object.keys(ar) as (keyof typeof ar)[];

export const getPosts = (locale: Locale) => blogSlugs.map((slug) => ({ slug, ...(locale === 'ar' ? ar : en)[slug] }));

export const blogUi = {
  ar: {
    nav: 'المدونة', title: 'مدونة Solution Scouts', lead: 'مقالات عملية عن المواقع والأنظمة وتشغيل المشاريع.',
    metaTitle: 'المدونة: مقالات عن المواقع وأنظمة الإدارة | Solution Scouts', read: 'اقرأ المقال', more: 'مقالات تانية',
    by: 'كتبها', author: 'مصطفى البنا', role: 'استشاري تسويق ومحاضر', authorUrl: 'https://mostafaelbanna.site',
  },
  en: {
    nav: 'Blog', title: 'Solution Scouts Blog', lead: 'Practical articles on websites, systems and running a business.',
    metaTitle: 'Blog: Websites and Business Systems | Solution Scouts', read: 'Read article', more: 'More articles',
    by: 'Written by', author: 'Mostafa Elbanna', role: 'Marketing consultant and lecturer', authorUrl: 'https://mostafaelbanna.site/en',
  },
} as const;
