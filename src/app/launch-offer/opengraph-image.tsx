import { ogImage } from '@/lib/ogImage';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Sang Froid founding offer';

export default function Image() {
  return ogImage({ eyebrow: 'Founding offer', title: 'Founding offer for your first project', sub: 'Limited places. See eligibility and terms.' });
}
