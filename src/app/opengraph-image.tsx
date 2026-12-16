import { ogImage } from '@/lib/ogImage';

// Edge runtime avoids a Windows-only "Invalid URL" prerender failure in the Node build of @vercel/og.
export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Sang Froid Studio, a creative digital studio';

export default function Image() {
  return ogImage({ eyebrow: 'Creative digital studio', title: 'Sang Froid', sub: 'Websites, branding and automation.' });
}
