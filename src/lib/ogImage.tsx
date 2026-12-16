import { ImageResponse } from 'next/og';

// Social card renderer. The image renderer cannot read CSS variables, so these brand values are repeated here (and only here).
const c = { ink: '#14081f', violet: '#5b24b5', pink: '#ff3d9a', pearl: '#fff9f6', lav: '#c9a6ea' };

export function ogImage({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: `linear-gradient(160deg, ${c.ink}, ${c.violet})`, color: c.pearl }}>
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, textTransform: 'uppercase', color: c.pink }}>{eyebrow}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: title.length > 26 ? 84 : 104, lineHeight: 1.02 }}>{title}</div>
          {sub ? <div style={{ display: 'flex', fontSize: 34, marginTop: 28, color: c.lav }}>{sub}</div> : null}
        </div>
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 4, color: c.lav }}>SANG FROID · CREATIVE DIGITAL STUDIO</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
