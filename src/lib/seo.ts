// SEO / GEO / AEO scaffolding (Phase 1). Pure helpers: pages call these, so metadata and schema stay consistent.
import type { Metadata } from 'next';
import { brand } from '@/brand.config';

export const siteBase = brand.siteUrl.replace(/\/$/, '');
export const abs = (path = '/') => `${siteBase}${path.startsWith('/') ? path : `/${path}`}`;

// Per-page metadata: unique title (use title.absolute for the full string), description, canonical and social cards.
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: abs(path), type: 'website', siteName: brand.name },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

export const itemListLd = (items: { name: string; path?: string; description?: string }[]) => ({
  '@type': 'ItemList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, ...(it.path ? { url: abs(it.path) } : {}), ...(it.description ? { description: it.description } : {}) })),
});

// FAQPage: pass the exact visible questions and answers (schema must match the page text).
export const faqLd = (qa: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qa.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const serviceLd = (s: { name: string; description: string; path: string; serviceType: string; areaServed?: string }) => ({
  '@type': 'Service',
  name: s.name,
  description: s.description,
  serviceType: s.serviceType,
  url: abs(s.path),
  provider: { '@id': `${siteBase}/#organization` },
  ...(s.areaServed ? { areaServed: s.areaServed } : {}),
});

export const articleLd = (a: { title: string; path: string; author: string; datePublished: string; dateModified?: string; image?: string }) => ({
  '@type': 'Article',
  headline: a.title,
  url: abs(a.path),
  author: { '@type': 'Person', name: a.author },
  datePublished: a.datePublished,
  dateModified: a.dateModified ?? a.datePublished,
  publisher: { '@id': `${siteBase}/#organization` },
  ...(a.image ? { image: a.image } : {}),
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
