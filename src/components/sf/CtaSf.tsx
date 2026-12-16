'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { brand } from '@/brand.config';
import { useMotion } from '../home/motionKit';
import { SfButton } from './Button';
import ReviewWall from './ReviewWall';

// Seamless loop: two identical spans, the track moves -50%, and every repeat ends with the "\u2022" separator.
const marquee = 'You grow, we handle \u2022 '.repeat(5);

// Closing CTA on the primary violet gradient with the site grid (dark version) behind it. Left about 45%: eyebrow, headline, text, buttons, chat line.
// Right about 55%: an endless wall of Instagram-style posts (see ReviewWall for why they are concept posts, not reviews).
// The ghost marquee lives in the bottom padding band, below the buttons and never behind the paragraph.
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

      {/* Ghost marquee: sits in the bottom padding band, below the buttons. */}
      <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-2 overflow-hidden opacity-[0.06]'>
        <div data-cs='marquee' className='flex w-max whitespace-nowrap font-display text-[min(5vw,9svh)] font-light uppercase leading-none'><span>{marquee}</span><span>{marquee}</span></div>
      </div>

      <div className='relative mx-auto w-full max-w-[1280px] px-[clamp(20px,8vw,150px)]'>
        <div className='grid items-center gap-12 md:grid-cols-[45fr_55fr] md:gap-x-14'>
          {/* Left: copy */}
          <div>
            <p className='sf-label'>Next step</p>
            <h2 className='font-display mt-5 !text-[clamp(2.75rem,5vw,4.5rem)] !leading-[1.05]'>
              <span className='block'>Be the next</span>
              <span className='block text-hot'>success story.</span>
            </h2>
            <div data-cs='copy' className='mt-6'>
              <p className='max-w-[520px] text-[clamp(1rem,1.4vw,1.25rem)] leading-[1.6] text-[color:var(--text-on-dark-muted)]'>Tell us about your business and what you want to achieve, and we&rsquo;ll map out the right next step.</p>
              <div className='mt-8 flex flex-wrap items-center gap-4'>
                <SfButton href='/contact' className='sf-btn-pulse'>Start a project</SfButton>
                <SfButton href={hello} variant='ghost' arrow={false}>Say hello</SfButton>
              </div>
              <p className='mt-6 text-[16px] text-[color:var(--text-on-dark-muted)]'>Prefer chat? <a href={dm} className='link-u text-white' {...(brand.instagram ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>DM us “Let’s talk”</a></p>
            </div>
          </div>

          {/* Right: endless post wall (3 columns on desktop, 2 on small screens, below the copy) */}
          <div className='pointer-events-none md:pointer-events-auto'>
            <ReviewWall />
          </div>
        </div>
      </div>
    </section>
  );
}
