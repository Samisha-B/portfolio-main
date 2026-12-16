'use client';
import { Fragment, useRef } from 'react';
import Link from 'next/link';
import { useMarquee } from './useMarquee';

// Tilted offer ribbon across the join between Process and Approach. Two rows move in opposite directions;
// scroll direction and velocity drive speed (see useMarquee). The whole band links to /launch-offer.
function Row({ words, dir }: { words: string[]; dir: 1 | -1 }) {
  const track = useRef<HTMLDivElement>(null);
  useMarquee(track, { speed: 70, dir });
  const half = (aria: boolean) => (
    <div aria-hidden={aria || undefined} className='flex shrink-0 items-center'>
      {[0, 1, 2].map((r) => words.map((t, i) => (
        <Fragment key={`${r}-${i}`}>
          <span>{t}</span>
          <span aria-hidden className='mx-[2.5vw] inline-block text-[0.55em] not-italic text-hot'>✦</span>
        </Fragment>
      )))}
    </div>
  );
  return (
    <div className='overflow-hidden'>
      <div ref={track} className='flex w-max whitespace-nowrap font-serif text-[clamp(2.5rem,6vw,5.5rem)] italic leading-[1.15] will-change-transform'>
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}

export default function OfferRibbon({ left }: { left: number }) {
  const words = left > 0 ? ['Three founding spots', '50% off your first project', 'Apply today'] : ['Founding spots fully booked', 'Get in touch'];
  return (
    <section data-theme='dark' aria-label='Founding offer' className='relative z-20 -my-[4vh] overflow-x-clip'>
      <Link href='/launch-offer' className='group -mx-[6%] block -rotate-2 bg-royal py-[3vh] text-peach shadow-[0_30px_60px_-30px_rgb(var(--c-ink)/0.6)] transition-[filter] duration-500 hover:brightness-110 focus-visible:brightness-110'>
        <Row words={words} dir={1} />
        <Row words={words} dir={-1} />
        <span className='sr-only'>Read about the founding offer</span>
      </Link>
    </section>
  );
}
