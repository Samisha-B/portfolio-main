'use client';
import { useEffect, useRef, useState } from 'react';
import { reduced } from './Reveal';

type Props = { mp4: string; webm?: string; poster: string; focal?: string; focalMobile?: string; scrub?: boolean };

// The hero media layer. Fills its parent (oversized slightly for depth).
// scrub=false: autoplay, muted, looping, paused when off screen.
// scrub=true: the parent timeline drives video.currentTime from scroll, so the video stays paused here.
// Falls back to the poster / brand gradient when the video is missing, fails, or the visitor
// prefers reduced motion or data saving. A brand tint (ink gradient + multiply layer) sits over the footage.
export default function HeroFilm({ mp4, webm, poster, focal = '50% 50%', focalMobile = '50% 50%', scrub = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<'video' | 'poster'>('video');

  useEffect(() => {
    const saveData = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced() || saveData) setMode('poster');
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || mode !== 'video') return;
    v.muted = true;
    if (scrub) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, [mode, scrub]);

  const style = {
    '--focal': focal,
    '--focal-m': focalMobile,
    backgroundImage: `url(${poster}), radial-gradient(60% 60% at 70% 30%, rgb(var(--c-glow) / 0.38), transparent 70%), radial-gradient(50% 50% at 20% 80%, rgb(var(--c-orchid) / 0.25), transparent 70%), linear-gradient(135deg, var(--color-mid), var(--color-ink))`,
    backgroundSize: 'cover',
  } as React.CSSProperties;

  return (
    <div data-hero-media aria-hidden className='absolute -inset-[6%] bg-ink [background-position:var(--focal-m)] md:[background-position:var(--focal)]' style={style}>
      {mode === 'video' && (
        <video
          ref={ref}
          className='pointer-events-none absolute inset-0 h-full w-full object-cover [object-position:var(--focal-m)] md:[object-position:var(--focal)]'
          autoPlay={!scrub}
          loop={!scrub}
          muted
          playsInline
          preload={scrub ? 'auto' : 'metadata'}
          poster={poster}
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
        >
          {webm ? <source src={webm} type='video/webm' /> : null}
          <source src={mp4} type='video/mp4' onError={() => setMode('poster')} />
        </video>
      )}
      <div className='pointer-events-none absolute inset-0' style={{ background: 'linear-gradient(180deg, rgb(var(--c-ink) / .55) 0%, rgb(var(--c-ink) / .15) 40%, rgb(var(--c-ink) / .85) 100%)' }} />
      <div className='pointer-events-none absolute inset-0 mix-blend-multiply' style={{ background: 'var(--color-mid)', opacity: 0.25 }} />
    </div>
  );
}
