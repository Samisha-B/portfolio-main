import { ogImage } from '@/lib/ogImage';
import { SERVICES } from '@/lib/siteContent';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Sang Froid service';

export default function Image({ params }: { params: { slug: string } }) {
  const s = SERVICES.find((x) => x.slug === params.slug);
  return ogImage({ eyebrow: s ? `Service ${s.n}` : 'Services', title: s?.name ?? 'Services', sub: s && !s.live ? 'Coming soon' : undefined });
}
