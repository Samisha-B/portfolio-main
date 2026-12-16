'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useMarquee } from './useMarquee';

// Offer strip above the nav, on every page. Moving text is specific and factual, driven by live slot counts.
// Slides away after 600px of scroll and returns on scroll up. It publishes its height as --strip-h so the nav can sit below it.
// The whole strip is one link; a visible pause control (WCAG 2.2.2) sits on the right. Duplicated text is aria-hidden.
export default function OfferStrip({ left, total }: { left: number; total: number }) {
  const track = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);

  const open = left > 0;
  const items = open
    ? ['Founding offer', `${total} spots only`, '50% off your first project', 'Zero registration fee', `${left} of ${total} spots left`, 'Now booking founding clients', 'Women-led businesses welcome', 'Applications reviewed individually']
    : ['All three founding spots are booked', 'Get in touch to hear about working with us'];
  const label = open ? `Founding offer: ${total} spots, 50% off. ${left} left. Learn more.` : 'Founding offer: all spots are booked. Learn more.';

  useMarquee(track, { speed: 40 * 0 + 60, paused: pausedRef });
  useEffect(() => { pausedRef.current = paused; }, [paused]);

  useEffect(() => {
    document.documentElement.style.setProperty('--strip-h', hidden ? '0px' : '40px');
  }, [hidden]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 600 && y > last + 2) setHidden(true);
      else if (y < last - 2 || y <= 600) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copy = (aria: boolean) => (
    <div aria-hidden={aria || undefined} className='flex shrink-0 items-center'>
      {[0, 1].map((r) => items.map((t, i) => (
        <Fragment key={`${r}-${i}`}>
          <span>{t}</span>
          <span aria-hidden className='mx-5 inline-block'>✦</span>
        </Fragment>
      )))}
    </div>
  );

  return (
    <div className={`fixed inset-x-0 top-0 z-[60] h-10 bg-hot text-ink transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>
      <Link href='/launch-offer' aria-label={label} onMouseEnter={() => (pausedRef.current = true)} onMouseLeave={() => (pausedRef.current = paused)} className='relative flex h-full items-center overflow-hidden text-[11px] font-medium uppercase tracking-[0.16em]'>
        <div className='min-w-0 flex-1 overflow-hidden'>
          <div ref={track} className='flex w-max whitespace-nowrap will-change-transform'>
            {copy(false)}
            {copy(true)}
          </div>
        </div>
        <span aria-hidden className='relative z-[1] shrink-0 bg-gradient-to-l from-hot via-hot to-transparent py-3 pl-10 pr-16'>Apply →</span>
      </Link>
      <button
        type='button'
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Play moving text' : 'Pause moving text'}
        className='absolute right-3 top-1/2 z-10 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-ink/40 text-[10px] transition-colors hover:bg-ink hover:text-hot'
      >
        {paused ? '▶' : '❚❚'}
      </button>
    </div>
  );
}
