import { ImageResponse } from 'next/og';
import { brand } from '@/brand.config';

// Edge runtime avoids a Windows-only "Invalid URL" prerender failure in the Node build of @vercel/og.
export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#241027', color: '#F3EBDD' }}>
        <div style={{ fontSize: 128, letterSpacing: 4 }}>{brand.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: '#E9CC70' }}>{brand.tagline}</div>
      </div>
    ),
    size
  );
}
