'use client';
import { useEffect, useRef, useState } from 'react';

// Shows a real website running inside the card. The site is rendered at a desktop size (1280 x 800)
// and scaled down to fit. It stays non-interactive, so page scrolling is never trapped, until the
// visitor presses the button. The iframe only loads once the card is near the viewport.
const W = 1280;
const H = 800;

export default function LiveSitePreview({ url, title }: { url: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        io.disconnect();
      }
    }, { rootMargin: '300px' });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={box} className='relative mt-6 aspect-[16/10] overflow-hidden border border-peach/20 bg-ink/60'>
      <div className='absolute inset-0 flex items-center justify-center p-4 text-center text-[11px] uppercase tracking-[0.2em] text-dusty'>Loading live preview</div>
      {near && (
        <iframe
          src={url}
          title={title}
          width={W}
          height={H}
          loading='lazy'
          referrerPolicy='no-referrer'
          sandbox='allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox'
          tabIndex={active ? 0 : -1}
          style={{ position: 'absolute', top: 0, left: 0, width: W, height: H, border: 0, background: '#fff', transformOrigin: 'top left', transform: `scale(${scale})`, pointerEvents: active ? 'auto' : 'none' }}
        />
      )}
      <button
        type='button'
        onClick={() => setActive((v) => !v)}
        aria-pressed={active}
        className='absolute bottom-3 left-3 border border-peach/40 bg-deep/85 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-peach backdrop-blur hover:border-orchid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orchid'
      >
        {active ? 'Stop exploring' : 'Explore the live site'}
      </button>
    </div>
  );
}
