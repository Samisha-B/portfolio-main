import type { MetadataRoute } from 'next';
import { brand } from '@/brand.config';

export default function robots(): MetadataRoute.Robots {
  const base = brand.siteUrl.replace(/\/$/, '');
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
