'use client';
import { useEffect, useRef, useState } from 'react';
import { reduced } from './Reveal';

type Props = { mp4: string; webm?: string; poster: string; focal?: string; focalMobile?: string };

// The hero media layer. Fills its parent (which is oversized by the scroll transition for depth).
// Autoplay, muted, looping, no controls. Falls back to the poster / brand gradient when the video
// is missing, fails, or the visitor prefers reduced motion or data saving.
export default function HeroFilm({ mp4, webm, poster, focal = '50% 50%', focalMobile = '50% 50%' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<'video' | 'poster'>('video');

  useEffect(() => {
    const saveData = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced() || saveData) setMode('poster');
  }, []);

  // Play only while on screen; pause when scrolled away to save CPU and battery.
  useEffect(() => {
    const v = ref.current;
    if (!v || mode !== 'video') return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, [mode]);

  const style = {
    '--focal': focal,
    '--focal-m': focalMobile,
    backgroundImage: `url(${poster}), radial-gradient(60% 60% at 70% 30%, rgba(141,75,232,0.55), transparent 70%), radial-gradient(50% 50% at 20% 80%, rgba(240,45,145,0.35), transparent 70%), linear-gradient(135deg, #35104F, #170B1D)`,
    backgroundSize: 'cover',
  } as React.CSSProperties;

  return (
    <div data-hero-media aria-hidden className='absolute -inset-[6%] bg-sf-midnight [background-position:var(--focal-m)] md:[background-position:var(--focal)]' style={style}>
      {mode === 'video' && (
        <video
          ref={ref}
          className='pointer-events-none absolute inset-0 h-full w-full object-cover [object-position:var(--focal-m)] md:[object-position:var(--focal)]'
          autoPlay
          muted
          loop
          playsInline
          preload='metadata'
          poster={poster}
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
        >
          {webm ? <source src={webm} type='video/webm' /> : null}
          <source src={mp4} type='video/mp4' onError={() => setMode('poster')} />
        </video>
      )}
    </div>
  );
}
