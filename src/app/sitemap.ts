import type { MetadataRoute } from 'next';
import { brand } from '@/brand.config';
import { PROJECTS, SERVICES } from '@/lib/siteContent';

// Update this date when page content changes meaningfully; an honest lastmod is more useful to crawlers than "now".
const UPDATED = new Date('2026-12-16');

export default function sitemap(): MetadataRoute.Sitemap {
  const base = brand.siteUrl.replace(/\/$/, '');
  const entries: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: '/services', priority: 0.9 },
    ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, priority: s.live ? 0.9 : 0.5 })),
    { path: '/work', priority: 0.8 },
    ...PROJECTS.map((p) => ({ path: `/work/${p.slug}`, priority: 0.6 })),
    { path: '/launch-offer', priority: 0.8 },
    { path: '/about', priority: 0.7 },
    { path: '/insights', priority: 0.5 },
    { path: '/contact', priority: 0.7 },
    { path: '/apply', priority: 0.5 },
    { path: '/privacy', priority: 0.2 },
    { path: '/terms', priority: 0.2 },
  ];
  return entries.map((e) => ({ url: `${base}${e.path}`, lastModified: UPDATED, priority: e.priority }));
}
