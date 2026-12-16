import { ogImage } from '@/lib/ogImage';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'About Sang Froid Studio';

export default function Image() {
  return ogImage({ eyebrow: 'About us', title: 'Creative minds. Technical thinking.' });
}
