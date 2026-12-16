import { ogImage } from '@/lib/ogImage';
import { PROJECTS } from '@/lib/siteContent';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Sang Froid concept project';

export default function Image({ params }: { params: { slug: string } }) {
  const p = PROJECTS.find((x) => x.slug === params.slug);
  return ogImage({ eyebrow: 'Concept project', title: p?.name ?? 'Selected work', sub: p ? `${p.industry} · ${p.services}` : undefined });
}
