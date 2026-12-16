'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { applyHref, firstThree, howItWorksHref, offer, type Slot } from '@/lib/slotsContent';
import LiveSitePreview from '@/components/LiveSitePreview';
import { useMotion } from '../home/motionKit';
import { SectionHeader, sentences } from './SectionHeader';
import { SfButton, SfTextLink } from './Button';
import { SfCard } from './Card';

const num = (n: number) => String(n).padStart(2, '0');
const statusText = (s: Slot['status']) => (s === 'available' ? 'Available' : s === 'booked' ? 'Booked' : s === 'in_progress' ? 'Booked · In progress' : 'Booked · Completed');

// Rounded mock browser frame used for every preview (16:10).
function Mock({ children }: { children: React.ReactNode }) {
  return (
    <div className='flex aspect-[16/10] flex-col overflow-hidden rounded-xl border border-white/15 bg-[rgba(20,8,31,.55)]'>
      <div className='flex shrink-0 gap-1.5 border-b border-white/10 px-3 py-2'>{[0, 1, 2].map((k) => <span key={k} className='h-2 w-2 rounded-full bg-white/25' />)}</div>
      <div className='relative flex-1'>{children}</div>
    </div>
  );
}

function Preview({ s }: { s: Slot }) {
  if (s.status === 'completed') {
    const live = Boolean(s.clientName) && s.previewMode === 'live' && Boolean(s.siteUrl);
    if (live) return <Mock><div className='absolute inset-0 overflow-hidden'><LiveSitePreview url={s.siteUrl} title={`${s.clientName} website, live preview`} /></div></Mock>;
    return (
      <Mock>
        {s.previewImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.previewImage} alt={`${s.clientName} website preview`} loading='lazy' className='absolute inset-0 h-full w-full object-cover' />
        ) : (
          <div className='flex h-full flex-col justify-between p-4 opacity-90'>
            <div className='space-y-2'><div className='h-2 w-1/3 rounded bg-white/20' /><div className='h-2 w-1/2 rounded bg-white/10' /></div>
            <p className='text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--text-on-dark-muted)]'>Website preview to be added</p>
          </div>
        )}
      </Mock>
    );
  }
  if (s.status === 'in_progress') {
    return (
      <Mock>
        <div aria-hidden className='space-y-3 p-4'>
          <div className='sf-shimmer h-2.5 w-2/3 rounded' />
          <div className='sf-shimmer h-2.5 w-1/2 rounded' />
          <div className='sf-shimmer mt-5 h-14 w-full rounded' />
          <div className='sf-shimmer h-2.5 w-1/3 rounded' />
        </div>
      </Mock>
    );
  }
  if (s.status === 'available') {
    return <Mock><div aria-hidden className='flex h-full items-center justify-center'><span className='font-serif text-[64px] italic leading-none text-[#ff3d9a]'>+</span></div></Mock>;
  }
  return <Mock><div aria-hidden className='h-full' /></Mock>;
}

function SlotCard({ s, last }: { s: Slot; last: boolean }) {
  const open = s.status === 'available';
  const chip = s.status === 'completed' ? 'Booked · Completed' : s.status === 'in_progress' ? firstThree.inProgress.label : open ? (last ? firstThree.available.label : 'Available') : firstThree.taken.label;
  const title = s.status === 'completed' ? s.clientName || 'Client name to be added' : s.status === 'in_progress' ? firstThree.inProgress.text : open ? firstThree.available.title : firstThree.taken.title;
  const meta = s.status === 'completed' ? [s.category || 'Business category to be added', s.description || 'Project description to be added by the studio team.'] : s.status === 'in_progress' ? [firstThree.inProgress.hidden] : open ? [firstThree.available.text] : [firstThree.taken.text];
  return (
    <SfCard viewCursor className={`flex h-full flex-col rounded-[20px] border bg-white/[0.04] p-6 backdrop-blur md:p-7 ${open ? 'sf-glow-pulse border-[#ff3d9a]' : 'border-white/15'}`}>
      <div className='flex items-center justify-between gap-3'>
        <span className='font-serif text-3xl italic leading-none text-[#ff3d9a]'>{num(s.id)}</span>
        <span className={`sf-chip ${open ? 'sf-chip--pink' : ''}`}>
          {open && <span className='relative flex h-2 w-2'><span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#14081f]/60' /><span className='relative inline-flex h-2 w-2 rounded-full bg-[#14081f]' /></span>}
          {chip}
        </span>
      </div>
      <div className='mt-5'><Preview s={s} /></div>
      <h4 className='mt-6 font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-light leading-snug tracking-tight'>{title}</h4>
      <div className='mt-3 space-y-1 text-[14px] leading-relaxed text-[color:var(--text-on-dark-muted)]'>{meta.map((m) => <p key={m}>{m}</p>)}</div>
      {s.status === 'completed' && (s.review.quote ? <p className='mt-3 border-l border-[#ff3d9a] pl-3 font-serif text-[15px] italic'>{s.review.quote}</p> : <p className='mt-3 text-[14px] text-[color:var(--text-on-dark-muted)]'>Client review to be added once approved.</p>)}
      {open && <div className='mt-auto pt-6'><SfButton href={applyHref} className='w-full'>{firstThree.available.cta}</SfButton></div>}
    </SfCard>
  );
}

export function LaunchOffer({ slots }: { slots: Slot[] }) {
  const ref = useRef<HTMLElement>(null);
  const openSlots = slots.filter((s) => s.status === 'available');
  const availableCount = openSlots.length;
  const offerOpen = availableCount > 0;

  useMotion(ref, (el) => {
    const on = (t: string, s = 'top 85%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-lo=intro]', { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-lo=left]') });
    gsap.from('[data-lo=glass]', { opacity: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: on('[data-lo=glass]') });
    // ANIMATION: 50% counts up; Zero fades in.
    el.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => {
      const o = { v: 0 };
      const suffix = n.dataset.suffix || '';
      gsap.to(o, { v: parseFloat(n.dataset.count || '0'), duration: 1.6, ease: 'power2.out', onUpdate: () => { n.textContent = `${Math.round(o.v)}${suffix}`; }, scrollTrigger: on('[data-lo=glass]') });
    });
    gsap.from('[data-lo=fade]', { opacity: 0, duration: 1.2, stagger: 0.2, scrollTrigger: on('[data-lo=glass]') });
    gsap.from('[data-lo=sub] > *', { opacity: 0, y: 20, duration: 0.8, stagger: 0.12, scrollTrigger: on('[data-lo=sub]') });
    // ANIMATION: cards stagger in (y 60 -> 0, 0.8s, stagger 0.15).
    gsap.from('[data-lo=card]', { y: 60, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: on('[data-lo=cards]', 'top 88%') });
  });

  return (
    <section ref={ref} id='offer' data-theme='dark' aria-labelledby='offer-h' className='sf sf-section sf-dark' style={{ background: 'linear-gradient(135deg, #14081f 0%, #3a1673 100%)' }}>
      <div aria-hidden className='absolute inset-x-0 top-0 h-px' style={{ background: 'linear-gradient(90deg, transparent, #d8b36a, #ff3d9a, transparent)' }} />
      <div aria-hidden className='sf-blob -right-40 -top-40 bg-[#ff3d9a]' />
      <div aria-hidden className='sf-blob -bottom-60 -left-60 bg-[#6b2fc0]' style={{ animationDelay: '-8s' }} />

      <div className='sf-container'>
        <div className='grid grid-cols-12 items-center gap-x-6 gap-y-14'>
          <div data-lo='left' className='col-span-12 md:col-span-7'>
            <SectionHeader id='offer-h' label={offer.eyebrow} lines={sentences(offerOpen ? offer.headline : offer.closedHeadline).map((l) => l)} size='md' upper gradientLast={offerOpen} />
            <p data-lo='intro' className='sf-body mt-8 max-w-[52ch] text-[color:var(--text-on-dark-muted)]'>{offerOpen ? offer.text : offer.closedText}</p>
            <div data-lo='intro' className='mt-8 flex flex-wrap items-center gap-x-8 gap-y-5'>
              {offerOpen ? (
                <>
                  <SfButton href={applyHref}>{offer.cta}</SfButton>
                  <SfTextLink href={howItWorksHref} arrow={false}>{offer.secondary}</SfTextLink>
                </>
              ) : (
                <SfButton href={offer.closedHref}>{offer.closedCta}</SfButton>
              )}
            </div>
            <p data-lo='intro' className='mt-6 max-w-[52ch] text-[13px] leading-relaxed text-[color:var(--text-on-dark-muted)]'>{offer.note}</p>
          </div>

          <div className='col-span-12 md:col-span-5'>
            <div data-lo='glass' className='sf-glass p-8 md:p-10'>
              {offerOpen && (
                <>
                  <div className='grid grid-cols-2'>
                    {offer.perks.map((p, i) => {
                      const pct = p.big.endsWith('%');
                      return (
                        <div key={p.big} className={i === 0 ? 'border-r border-white/[0.12] pr-6' : 'pl-6'}>
                          {pct ? <p data-count={parseFloat(p.big)} data-suffix='%' className='font-serif text-[clamp(3rem,5vw,4.5rem)] italic leading-none text-[#ff3d9a]'>{p.big}</p> : <p data-lo='fade' className='font-serif text-[clamp(3rem,5vw,4.5rem)] italic leading-none text-[#ff3d9a]'>{p.big}</p>}
                          <p className='mt-3 text-[14px] leading-snug text-[color:var(--text-on-dark-muted)]'>{p.label}</p>
                        </div>
                      );
                    })}
                  </div>
                  <div className='my-7 h-px bg-white/[0.12]' />
                  <p className='font-serif text-[clamp(1.25rem,1.6vw,1.5rem)] italic leading-snug'>{offer.womenLed.title}</p>
                  <p className='mt-2 text-[14px] leading-relaxed text-[color:var(--text-on-dark-muted)]'>{offer.womenLed.text}</p>
                  <div className='my-7 h-px bg-white/[0.12]' />
                </>
              )}
              <p className='text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--text-on-dark-muted)]'>{availableCount} of {slots.length} spots available</p>
              <ul className='mt-4 flex flex-wrap gap-2'>
                {slots.map((s) => (
                  <li key={s.id} className='sf-chip text-[11px]'>
                    {s.status === 'available' ? <span className='relative flex h-2 w-2'><span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff3d9a]' /><span className='relative inline-flex h-2 w-2 rounded-full border border-[#ff3d9a]' /></span> : <span className={`h-2 w-2 rounded-full bg-[#ff3d9a] ${s.status === 'in_progress' ? 'opacity-60' : ''}`} />}
                    {num(s.id)} · {statusText(s.status)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className='mt-20 border-t border-white/[0.12] pt-12 md:mt-28'>
          <div data-lo='sub' className='flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-10'>
            <div>
              <p className='sf-label'>{firstThree.eyebrow}</p>
              <h3 className='sf-h3 mt-4 font-display'>{firstThree.heading}</h3>
            </div>
            <p className='max-w-md font-serif text-[clamp(1.125rem,1.5vw,1.375rem)] italic leading-snug text-[color:var(--text-on-dark-muted)] md:text-right'>{firstThree.sub}</p>
          </div>
          <div data-lo='cards' role='region' aria-label='Our first three clients' tabIndex={0} className='-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0'>
            {slots.map((s) => (
              <div key={s.id} data-lo='card' className='w-[85%] shrink-0 snap-center md:w-auto'>
                <SlotCard s={s} last={openSlots.length === 1} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
