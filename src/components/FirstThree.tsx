'use client';

import { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyHref, firstThree, howItWorksHref, offer, type Slot } from '@/lib/slotsContent';
import LiveSitePreview from '@/components/LiveSitePreview';

const num = (n: number) => String(n).padStart(2, '0');
const statusText = (s: string) =>
  s === 'available' ? 'Available' : s === 'booked' ? 'Booked' : s === 'in_progress' ? 'Booked · In progress' : 'Booked · Completed';

function Tag({ children, hot = false }: { children: React.ReactNode; hot?: boolean }) {
  return (
    <span className={`inline-block whitespace-nowrap px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] ${hot ? 'bg-hot text-peach' : 'border border-peach/30 text-peach/85'}`}>{children}</span>
  );
}

const card = 'ft-card relative flex min-h-0 flex-col overflow-hidden border bg-peach/[0.04] p-4 backdrop-blur-sm transition-[transform,border-color,background-color] duration-500 ease-out motion-safe:hover:-translate-y-0.5 hover:bg-peach/[0.07] md:h-full md:p-5';
const frame = 'mt-3 flex min-h-[110px] flex-1 items-center justify-center overflow-hidden border border-peach/15 bg-ink/40 md:min-h-0';
const micro = 'text-[10px] uppercase tracking-[0.2em] text-peach/60';

function Head({ s, tag, hot }: { s: Slot; tag: string; hot?: boolean }) {
  return (
    <div className='flex items-center justify-between gap-3'>
      <span className='font-serif text-2xl italic leading-none text-bloom'>{num(s.id)}</span>
      <Tag hot={hot}>{tag}</Tag>
    </div>
  );
}

function ShowcaseCard({ s }: { s: Slot }) {
  const ready = Boolean(s.clientName);
  const live = ready && s.previewMode === 'live' && Boolean(s.siteUrl);
  return (
    <article className={`${card} border-peach/20 hover:border-orchid/60`}>
      <Head s={s} tag='Booked · Completed' />
      {live ? (
        <div className='mt-3 min-h-[110px] flex-1 overflow-hidden md:min-h-0'><LiveSitePreview url={s.siteUrl} title={`${s.clientName} website, live preview`} /></div>
      ) : (
        <div className={frame}>
          {s.previewImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.previewImage} alt={`${s.clientName} website preview`} loading='lazy' className='h-full w-full object-cover' />
          ) : (
            <span className={`${micro} p-3 text-center`}>Website preview to be added</span>
          )}
        </div>
      )}
      <p className={`${micro} mt-3`}>{s.category || 'Business category to be added'}</p>
      <h3 className='mt-1 font-display text-xl font-light leading-tight tracking-tight md:text-2xl'>{s.clientName || 'Client name to be added'}</h3>
      <p className='mt-1 line-clamp-2 text-sm text-peach/80'>{s.description || 'Project description to be added by the studio team.'}</p>
      {s.services.length > 0 && (
        <ul className='mt-2 flex flex-wrap gap-1.5'>
          {s.services.map((x) => <li key={x} className='border border-peach/25 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-peach/80'>{x}</li>)}
        </ul>
      )}
      {s.review.quote ? (
        <figure className='mt-3 border-l border-hot pl-3'>
          <blockquote className='line-clamp-2 font-serif text-sm italic text-peach/90'>{s.review.quote}</blockquote>
          {s.review.author && <figcaption className={`${micro} mt-1`}>{s.review.author}</figcaption>}
        </figure>
      ) : (
        <p className='mt-3 border-l border-peach/25 pl-3 text-xs text-peach/65'>Client review to be added once approved.</p>
      )}
      {(ready && s.siteUrl) || s.caseStudyHref ? (
        <div className='mt-3 flex flex-wrap items-center gap-x-5 gap-y-2'>
          {ready && s.siteUrl && <a href={s.siteUrl} target='_blank' rel='noopener noreferrer' className='link-u text-[10px] uppercase tracking-[0.2em]'>Visit website ↗</a>}
          {s.caseStudyHref && <Link href={s.caseStudyHref} className='link-u text-[10px] uppercase tracking-[0.2em]'>Read the story</Link>}
        </div>
      ) : null}
    </article>
  );
}

function ProgressCard({ s }: { s: Slot }) {
  return (
    <article className={`${card} border-peach/20 hover:border-orchid/60`}>
      <Head s={s} tag={firstThree.inProgress.label} />
      <div aria-hidden className={`${frame} !items-start !justify-start flex-col p-4`}>
        <div className='h-1.5 w-2/3 bg-peach/20' />
        <div className='mt-2.5 h-1.5 w-1/2 bg-peach/10' />
        <div className='mt-4 w-full flex-1 border border-peach/10' />
        <div className='mt-3 h-px w-full overflow-hidden bg-peach/15'><div className='ft-bar h-px w-1/3 bg-hot' /></div>
      </div>
      <p className='mt-3 font-serif text-base italic leading-snug text-peach/90'>{firstThree.inProgress.text}</p>
      <p className='mt-2 text-xs text-peach/60'>{firstThree.inProgress.hidden}</p>
    </article>
  );
}

function OpenCard({ s, last }: { s: Slot; last: boolean }) {
  return (
    <article className={`${card} ft-open border-hot/70 bg-hot/[0.07] hover:border-hot`}>
      <Head s={s} tag={last ? firstThree.available.label : 'Available'} hot />
      <div aria-hidden className={`${frame} border-dashed border-hot/40`}>
        <span className='font-serif text-5xl italic leading-none text-peach/40'>+</span>
      </div>
      <h3 className='mt-3 font-display text-xl font-light leading-tight tracking-tight md:text-2xl'>{firstThree.available.title}</h3>
      <p className='mt-1 text-sm text-peach/80'>{firstThree.available.text}</p>
      <div className='mt-3'>
        <Link href={applyHref} className='btn btn-accent !px-4 !py-2 !text-[10px]'>
          {firstThree.available.cta}
          <span aria-hidden className='arr'>→</span>
        </Link>
      </div>
    </article>
  );
}

function TakenCard({ s }: { s: Slot }) {
  return (
    <article className={`${card} border-peach/20`}>
      <Head s={s} tag={firstThree.taken.label} />
      <div className='flex-1' />
      <h3 className='font-display text-xl font-light leading-tight tracking-tight md:text-2xl'>{firstThree.taken.title}</h3>
      <p className='mt-1 text-sm text-peach/80'>{firstThree.taken.text}</p>
    </article>
  );
}

export function FirstThree({ slots }: { slots: Slot[] }) {
  const root = useRef<HTMLElement>(null);
  const openSlots = slots.filter((s) => s.status === 'available');
  const availableCount = openSlots.length;
  const offerOpen = availableCount > 0;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: el, start: 'top 70%', once: true } });
        tl.from('[data-ft="intro"] > *', { y: 24, opacity: 0, duration: 0.8, stagger: 0.09 })
          .from('[data-ft="perk"]', { y: 16, opacity: 0, duration: 0.7, stagger: 0.18 }, '-=0.5')
          .from('[data-ft="divider"]', { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: 'power2.inOut' }, '-=0.4')
          .from('[data-ft="head"] > *', { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.6')
          .from('.ft-card', { y: 18, opacity: 0, duration: 0.8, stagger: 0.14 }, '-=0.3');
      }, el);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [slots]);

  return (
    <section ref={root} id='offer' data-theme='dark' aria-labelledby='offer-heading' className='grain relative overflow-hidden px-5 pb-12 pt-24 text-peach md:flex md:h-[100svh] md:min-h-[640px] md:flex-col md:px-14 md:pb-6 md:pt-[84px]' style={{ background: 'linear-gradient(135deg, #170B1D 0%, #35104F 55%, #4a1f78 100%)' }}>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 100% 0%, rgba(141,75,232,0.22), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(240,45,145,0.08), transparent 70%)' }} />

      <div className='relative flex min-h-0 flex-1 flex-col'>
        <div className='grid gap-8 md:grid-cols-12 md:items-center md:gap-12 md:pb-4'>
          <div data-ft='intro' className='md:col-span-7'>
            <p className='eyebrow'>{offer.eyebrow}</p>
            <h2 id='offer-heading' className='mt-3 font-display font-light uppercase leading-[1] tracking-tightest text-[clamp(1.9rem,min(3.6vw,6.2vh),3.4rem)]'>
              {offerOpen ? offer.headline : offer.closedHeadline}
            </h2>
            <p className='mt-3 max-w-xl text-[clamp(0.9rem,1.5vh,1.05rem)] leading-relaxed text-peach/80'>{offerOpen ? offer.text : offer.closedText}</p>
            <div className='mt-4 flex flex-wrap items-center gap-x-7 gap-y-3'>
              {offerOpen ? (
                <>
                  <Link href={applyHref} className='btn btn-accent'>{offer.cta}<span aria-hidden className='arr'>→</span></Link>
                  <Link href={howItWorksHref} className='link-u text-[11px] uppercase tracking-[0.22em]'>{offer.secondary}</Link>
                </>
              ) : (
                <Link href={offer.closedHref} className='btn btn-accent'>{offer.closedCta}<span aria-hidden className='arr'>→</span></Link>
              )}
            </div>
            <p className='mt-3 max-w-lg text-xs text-peach/60'>{offer.note}</p>
          </div>

          <div className='md:col-span-5'>
            {offerOpen && (
              <div className='border-t border-peach/20'>
                <ul className='grid grid-cols-1 sm:grid-cols-2'>
                  {offer.perks.map((p, i) => (
                    <li data-ft='perk' key={p.big} className={`flex items-baseline gap-4 border-b border-peach/20 py-3 ${i === 0 ? 'sm:border-r sm:pr-4' : 'sm:pl-4'}`}>
                      <span className='font-serif text-3xl italic leading-none text-bloom md:text-4xl'>{p.big}</span>
                      <span className='text-sm text-peach/85'>{p.label}</span>
                    </li>
                  ))}
                </ul>
                <div data-ft='perk' className='border-b border-peach/20 py-3'>
                  <p className='font-serif text-lg italic text-bloom'>{offer.womenLed.title}</p>
                  <p className='mt-1 text-xs leading-relaxed text-peach/70'>{offer.womenLed.text}</p>
                </div>
              </div>
            )}
            <div data-ft='perk' className='mt-3 flex flex-wrap items-center gap-2'>
              <span className={micro}>{availableCount} of {slots.length} spots available</span>
              {slots.map((s) => (
                <span key={s.id} className='border border-peach/25 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-peach/75'>{num(s.id)} · {statusText(s.status)}</span>
              ))}
            </div>
          </div>
        </div>

        <div data-ft='divider' aria-hidden className='mt-5 h-px w-full bg-gradient-to-r from-hot/60 via-orchid/40 to-transparent md:mt-2' />

        <div id='first-three' data-ft='head' className='mt-4 flex flex-col gap-1 md:flex-row md:items-end md:justify-between md:gap-8'>
          <div className='flex flex-wrap items-baseline gap-x-5'>
            <p className='eyebrow'>{firstThree.eyebrow}</p>
            <h3 className='font-display text-2xl font-light uppercase leading-none tracking-tightest md:text-[clamp(1.5rem,3vh,2.1rem)]'>{firstThree.heading}</h3>
          </div>
          <p className='font-serif text-base italic text-bloom md:text-lg'>{firstThree.sub}</p>
        </div>

        <div className='mt-3 grid gap-4 md:min-h-0 md:flex-1 md:grid-cols-3 md:grid-rows-1 md:gap-5'>
          {slots.map((s) =>
            s.status === 'completed' ? <ShowcaseCard key={s.id} s={s} />
              : s.status === 'in_progress' ? <ProgressCard key={s.id} s={s} />
              : s.status === 'available' ? <OpenCard key={s.id} s={s} last={openSlots.length === 1} />
              : <TakenCard key={s.id} s={s} />
          )}
        </div>
      </div>

      <style>{`
        @keyframes ftbar{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}
        @keyframes ftglow{0%,100%{box-shadow:0 0 0 0 rgba(240,45,145,0)}50%{box-shadow:0 0 28px 0 rgba(240,45,145,.28)}}
        @media (prefers-reduced-motion: no-preference){
          .ft-bar{animation:ftbar 3s ease-in-out infinite}
          .ft-open{animation:ftglow 4s ease-in-out infinite}
        }
      `}</style>
    </section>
  );
}
