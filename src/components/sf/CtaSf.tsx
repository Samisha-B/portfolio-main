'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { brand } from '@/brand.config';
import { useMotion } from '../home/motionKit';
import { SfButton } from './Button';
import ProjectFeed from './ProjectFeed';
import './projectFeed.css';

// Seamless loop: two identical spans, the track moves -50%, and every repeat ends with the "\u2022" separator.
const marquee = 'You grow, we handle \u2022 '.repeat(5);

// Closing CTA on the primary violet gradient with the site grid (dark version) behind it.
// Left: eyebrow, two-line headline, text, buttons, chat line. Right: the endless project feed (src/components/sf/ProjectFeed.tsx).
// The ghost marquee lives in the bottom padding band, below the content, so the feed never overlaps it.
export function CtaSf() {
  const ref = useRef<HTMLElement>(null);
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  const dm = brand.instagram || '/contact';

  useMotion(ref, (el) => {
    const on = (t: string, s = 'top 80%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-cs=copy] > *', { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-cs=copy]', 'top 90%') });
    // Marquee at 6% opacity; scroll direction flips it.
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

      {/* Ghost marquee: sits in the bottom padding band, below the content. */}
      <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-2 overflow-hidden opacity-[0.06]'>
        <div data-cs='marquee' className='flex w-max whitespace-nowrap font-display text-[min(5vw,9svh)] font-light uppercase leading-none'><span>{marquee}</span><span>{marquee}</span></div>
      </div>

      <div className='relative mx-auto w-full max-w-[1280px]' style={{ paddingInline: 'clamp(24px, 5vw, 80px)' }}>
        <div className='pf-layout'>
          {/* Left: copy (the headline size follows this column's width, so "success story." always fits on its own line) */}
          <div className='pf-copy'>
            <p className='sf-label'>Next step</p>
            <h2 className='font-display mt-5 whitespace-nowrap !text-[clamp(2.75rem,11cqw,4.25rem)] !leading-[1.05]'>
              Be the next<br />
              <span className='text-hot'>success story.</span>
            </h2>
            <div data-cs='copy' className='mt-6'>
              <p className='pf-sub'>Tell us about your business and what you want to achieve, and we&rsquo;ll map out the right next step.</p>
              <div className='pf-buttons'>
                <SfButton href='/contact' className='sf-btn-pulse'>Start a project</SfButton>
                <SfButton href={hello} variant='ghost' arrow={false}>Say hello</SfButton>
              </div>
              <p className='pf-chat'>Prefer chat? <a href={dm} className='link-u text-white' {...(brand.instagram ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>DM us “Let’s talk”</a></p>
            </div>
          </div>

          {/* Right: the feed */}
          <ProjectFeed />
        </div>
      </div>
    </section>
  );
}
