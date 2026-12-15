import type { MetadataRoute } from 'next';
import { brand } from '@/brand.config';
import { PROJECTS, SERVICES } from '@/lib/siteContent';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = brand.siteUrl.replace(/\/$/, '');
  const now = new Date();
  const paths = [
    '',
    '/services',
    ...SERVICES.filter((s) => s.live).map((s) => `/services/${s.slug}`),
    '/work',
    ...PROJECTS.map((p) => `/work/${p.slug}`),
    '/about',
    '/insights',
    '/contact',
    '/apply',
    '/privacy',
    '/terms',
  ];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: now, priority: p === '' ? 1 : 0.7 }));
}
