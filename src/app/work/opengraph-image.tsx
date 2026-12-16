import { ogImage } from '@/lib/ogImage';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Selected concept work by Sang Froid Studio';

export default function Image() {
  return ogImage({ eyebrow: 'Selected work', title: 'Selected concept work', sub: 'Brands, websites and enquiry flows.' });
}
