'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { brand } from '@/brand.config';
import { finalCta } from '@/lib/homeContent';
import { Words } from '../Reveal';
import { useMotion } from '../home/motionKit';
import { SfButton } from './Button';
import PipelineArt from './PipelineArt';

// Seamless loop: two identical spans, the track moves -50%, and every repeat ends with the "\u2022" separator.
const marquee = 'You grow, we handle \u2022 '.repeat(5);

// Closing CTA on the primary violet gradient, sized to fit one screen (min-height 100svh, content centred, clear of the floating navbar).
// It carries the site grid (dark version) behind its content. Right side (desktop): the "pipeline coming together" graphic. Mobile: a compact vertical pipeline below the buttons.
// The ghost marquee lives in the bottom padding band, so it is always below the buttons and never behind the paragraph.
export function CtaSf() {
  const ref = useRef<HTMLElement>(null);
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  const dm = brand.instagram || '/contact';

  useMotion(ref, (el) => {
    const on = (t: string, s = 'top 80%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-cs=copy] > *', { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-cs=copy]', 'top 90%') });
    // Marquee at 6% opacity; scroll direction flips it. Speed is kept close to the old marquee (about 18vw per second).
    let offScroll = () => {};
    const track = el.querySelector<HTMLElement>('[data-cs=marquee]');
    if (track) {
      const loop = gsap.to(track, { xPercent: -50, duration: 12, ease: 'none', repeat: -1 });
      let dir = 1;
      let last = window.scrollY;
      const onScroll = () => {
        const y = window.scrollY;
        const d = y > last ? 1 : -1;
        last = y;
        if (d !== dir) { dir = d; gsap.to(loop, { timeScale: dir, duration: 0.5 }); }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      offScroll = () => window.removeEventListener('scroll', onScroll);
    }
    return () => offScroll();
  });

  return (
    <section ref={ref} id='contact' data-theme='dark' aria-label='Start a project' className='sf sf-dark site-grid site-grid--dark relative flex min-h-[100svh] items-center overflow-hidden' style={{ background: 'linear-gradient(160deg, var(--ink-800), var(--color-royal))', paddingTop: 'clamp(96px, 14svh, 140px)', paddingBottom: 72 }}>
      <div aria-hidden className='sf-blob -right-40 top-0 bg-hot' style={{ opacity: 0.2 }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-28' style={{ background: 'linear-gradient(var(--peach-50), transparent)' }} />

      {/* Ghost marquee: sits in the bottom padding band, below the buttons. */}
      <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-2 overflow-hidden opacity-[0.06]'>
        <div data-cs='marquee' className='flex w-max whitespace-nowrap font-display text-[min(5vw,9svh)] font-light uppercase leading-none'><span>{marquee}</span><span>{marquee}</span></div>
      </div>

      {/* Desktop graphic: its own box on the right, never under the text column. */}
      <div aria-hidden className='pointer-events-none absolute right-[3vw] top-1/2 hidden h-[min(62vh,560px)] w-[min(34vw,460px)] -translate-y-1/2 md:block'>
        <PipelineArt layout='zig' />
      </div>

      <div className='sf-container relative w-full'>
        <div className='grid grid-cols-12'>
          <div className='col-span-12 md:col-span-7'>
            <p className='sf-label'>Next step</p>
            <Words as='h2' text={finalCta.heading} className='emph mt-5 font-display text-[clamp(2.5rem,5.5vw,5rem)] font-light leading-[0.98] tracking-[-0.03em]' />
            <div data-cs='copy' className='mt-6'>
              <p className='sf-body max-w-[40ch] text-[color:var(--text-on-dark-muted)]'>{finalCta.text}</p>
              <div className='mt-6 flex flex-wrap items-center gap-4'>
                <SfButton href={finalCta.cta.href} className='sf-btn-pulse'>{finalCta.cta.label}</SfButton>
                <SfButton href={hello} variant='ghost' arrow={false}>Say hello</SfButton>
              </div>
              <p className='mt-4 text-[14px] text-[color:var(--text-on-dark-muted)]'>Prefer chat? <a href={dm} className='link-u text-peach' {...(brand.instagram ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>DM us “Let’s talk”</a></p>
            </div>
          </div>
        </div>

        {/* Mobile graphic: compact vertical pipeline below the buttons, no mouse parallax. */}
        <div aria-hidden className='pointer-events-none mt-10 md:hidden'>
          <div className='mx-auto w-[min(62vw,240px)]'><PipelineArt layout='col' /></div>
        </div>
      </div>
    </section>
  );
}
