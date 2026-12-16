'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { applyHref, firstThree, offer, type Slot } from '@/lib/slotsContent';
import { launchFaq, launchSteps, launchTerms } from '@/lib/launchContent';
import { Words } from '../Reveal';
import { useMotion } from '../home/motionKit';
import { SfButton } from '../sf/Button';
import { SfCard } from '../sf/Card';
import { SfVars } from '../sf/SfVars';

const num = (n: number) => String(n).padStart(2, '0');
const chipText = (s: Slot['status'], last: boolean) =>
  s === 'completed' ? 'Booked · Completed' : s === 'in_progress' ? firstThree.inProgress.label : s === 'available' ? (last ? firstThree.available.label : 'Available') : firstThree.taken.label;

function slotCopy(s: Slot) {
  if (s.status === 'completed') return { title: s.clientName || 'Completed project', text: s.description || 'Client details are shared once they are approved for public display.' };
  if (s.status === 'in_progress') return { title: 'Now in progress', text: firstThree.inProgress.text };
  if (s.status === 'available') return { title: firstThree.available.title, text: firstThree.available.text };
  return { title: firstThree.taken.title, text: firstThree.taken.text };
}

export function LaunchPage({ slots }: { slots: Slot[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const open = slots.filter((s) => s.status === 'available');
  const offerOpen = open.length > 0;

  useMotion(ref, (el) => {
    const on = (t: string, s = 'top 85%') => ({ trigger: t, start: s, once: true });
    gsap.from('[data-lp=intro] > *', { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: on('[data-lp=intro]', 'top 95%') });
    gsap.from('[data-lp=stats]', { opacity: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: on('[data-lp=stats]', 'top 95%') });
    el.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => {
      const o = { v: 0 };
      gsap.to(o, { v: parseFloat(n.dataset.count || '0'), duration: 1.6, ease: 'power2.out', onUpdate: () => { n.textContent = `${Math.round(o.v)}${n.dataset.suffix || ''}`; }, scrollTrigger: on('[data-lp=stats]', 'top 95%') });
    });
    gsap.from('[data-lp=card]', { opacity: 0, y: 60, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: on('[data-lp=cards]') });
    gsap.from('[data-lp=line]', { scaleX: 0, transformOrigin: 'left center', duration: 1.4, ease: 'power2.inOut', scrollTrigger: on('[data-lp=steps]') });
    gsap.from('[data-lp=step]', { opacity: 0, y: 40, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: on('[data-lp=steps]') });
    gsap.from('[data-lp=term]', { opacity: 0, y: 24, duration: 0.7, stagger: 0.08, scrollTrigger: on('[data-lp=terms]') });
    gsap.from('[data-lp=faq]', { opacity: 0, y: 24, duration: 0.7, stagger: 0.08, scrollTrigger: on('[data-lp=faqs]') });
  });

  return (
    <div ref={ref} className='sf'>
      <SfVars />

      {/* Hero */}
      <section data-theme='light' className='sf-section sf-light paper' aria-labelledby='lo-h1' style={{ paddingTop: 'clamp(120px,14vw,200px)' }}>
        <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(40% 45% at 0% 100%, rgb(var(--c-orchid) / 0.4), rgb(var(--c-hot) / 0.08) 50%, transparent 75%)' }} />
        <div className='sf-container'>
          <div className='grid grid-cols-12 items-center gap-x-6 gap-y-12'>
            <div className='col-span-12 md:col-span-7'>
              <p className='sf-label'>{offer.eyebrow}</p>
              <Words as='h1' text={offerOpen ? 'Three spots. One big *opportunity.*' : offer.closedHeadline} className='emph sf-h2 sf-h2--md mt-6 font-display' />
              <div data-lp='intro'>
                <p className='sf-body mt-8 max-w-[52ch] text-[color:var(--text-on-light-muted)]'>{offerOpen ? offer.text : offer.closedText}</p>
                <div className='mt-8 flex flex-wrap items-center gap-x-8 gap-y-5'>
                  {offerOpen ? <SfButton href={applyHref}>{offer.cta}</SfButton> : <SfButton href={offer.closedHref}>{offer.closedCta}</SfButton>}
                  <span className='sf-chip'>
                    <span className='relative flex h-2 w-2'>{offerOpen && <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--pink-500)]' />}<span className='relative inline-flex h-2 w-2 rounded-full bg-[color:var(--pink-500)]' /></span>
                    {open.length} of {slots.length} spots available
                  </span>
                </div>
                <p className='mt-6 max-w-[52ch] text-[13px] leading-relaxed text-[color:var(--text-on-light-muted)]'>{offer.note}</p>
              </div>
            </div>

            <div className='col-span-12 md:col-span-5'>
              <div data-lp='stats' className='rounded-[20px] border border-ink/10 bg-pearl/70 p-8 backdrop-blur md:p-10'>
                {offerOpen && (
                  <>
                    <div className='grid grid-cols-2'>
                      {offer.perks.map((p, i) => (
                        <div key={p.big} className={i === 0 ? 'border-r border-ink/10 pr-6' : 'pl-6'}>
                          {p.big.endsWith('%')
                            ? <p data-count={parseFloat(p.big)} data-suffix='%' className='font-serif text-[clamp(3rem,5vw,4.5rem)] italic leading-none text-royal'>{p.big}</p>
                            : <p className='font-serif text-[clamp(3rem,5vw,4.5rem)] italic leading-none text-royal'>{p.big}</p>}
                          <p className='mt-3 text-[14px] leading-snug text-[color:var(--text-on-light-muted)]'>{p.label}</p>
                        </div>
                      ))}
                    </div>
                    <div className='my-7 h-px bg-ink/10' />
                    <p className='font-serif text-[clamp(1.25rem,1.6vw,1.5rem)] italic leading-snug text-royal'>{offer.womenLed.title}</p>
                    <p className='mt-2 text-[14px] leading-relaxed text-[color:var(--text-on-light-muted)]'>{offer.womenLed.text}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spots tracker */}
      <section data-theme='light' className='sf-section sf-light paper bg-pearl' aria-labelledby='lo-spots' style={{ paddingBlock: 'clamp(72px,9vw,128px)' }}>
        <div className='sf-container'>
          <p className='sf-label'>{firstThree.eyebrow}</p>
          <h2 id='lo-spots' className='sf-h3 mt-4 font-display'>{firstThree.heading}</h2>
          <p className='mt-3 max-w-xl font-serif text-[clamp(1.125rem,1.5vw,1.375rem)] italic text-[color:var(--text-on-light-muted)]'>{firstThree.sub}</p>
          <div data-lp='cards' role='region' aria-label='Founding client slots' tabIndex={0} className='-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0'>
            {slots.map((s) => {
              const c = slotCopy(s);
              const avail = s.status === 'available';
              return (
                <div key={s.id} data-lp='card' className='w-[85%] shrink-0 snap-center md:w-auto'>
                  <SfCard viewCursor className={`flex h-full min-h-[260px] flex-col rounded-[20px] border bg-peach p-6 md:p-7 ${avail ? 'sf-glow-pulse border-[color:var(--pink-500)]' : 'border-ink/15'}`}>
                    <div className='flex items-center justify-between gap-3'>
                      <span className='font-serif text-3xl italic leading-none text-pinktext'>{num(s.id)}</span>
                      <span className={`sf-chip ${avail ? 'sf-chip--pink' : ''}`}>{chipText(s.status, open.length === 1)}</span>
                    </div>
                    <h3 className='mt-8 font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-light leading-snug tracking-tight'>{c.title}</h3>
                    <p className='mt-3 text-[14px] leading-relaxed text-[color:var(--text-on-light-muted)]'>{c.text}</p>
                    {avail && <div className='mt-auto pt-6'><SfButton href={applyHref} className='w-full'>{firstThree.available.cta}</SfButton></div>}
                  </SfCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id='how-it-works' data-theme='light' className='sf-section sf-light paper' aria-labelledby='lo-how' style={{ paddingBlock: 'clamp(72px,9vw,128px)' }}>
        <div className='sf-container'>
          <p className='sf-label'>{offer.secondary}</p>
          <h2 id='lo-how' className='sf-h3 mt-4 font-display'>Apply, review, kickoff.</h2>
          <div data-lp='steps' className='relative mt-12'>
            <div data-lp='line' aria-hidden className='absolute left-0 right-0 top-[1.4rem] hidden h-px bg-royal/40 md:block' />
            <ol className='grid gap-10 md:grid-cols-3 md:gap-8'>
              {launchSteps.map((s) => (
                <li key={s.n} data-lp='step' className='relative'>
                  <span className='relative inline-block bg-peach pr-4 font-serif text-4xl italic leading-none text-pinktext'>{s.n}</span>
                  <h3 className='mt-5 font-display text-2xl font-light tracking-tight'>{s.t}</h3>
                  <p className='mt-2 max-w-[32ch] text-[15px] leading-relaxed text-[color:var(--text-on-light-muted)]'>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Eligibility and terms + FAQ */}
      <section data-theme='light' className='sf-section sf-light paper bg-pearl' aria-labelledby='lo-terms' style={{ paddingBlock: 'clamp(72px,9vw,128px)' }}>
        <div className='sf-container grid grid-cols-12 gap-x-8 gap-y-16'>
          <div className='col-span-12 md:col-span-5'>
            <p className='sf-label'>Eligibility &amp; terms</p>
            <h2 id='lo-terms' className='sf-h3 mt-4 font-display'>The offer in plain language.</h2>
            <dl data-lp='terms' className='mt-8 border-t border-ink/15'>
              {launchTerms.map((t) => (
                <div key={t.t} data-lp='term' className='border-b border-ink/15 py-4'>
                  <dt className='text-[11px] font-medium uppercase tracking-[0.18em] text-pinktext'>{t.t}</dt>
                  <dd className='mt-1 text-[15px] leading-relaxed'>{t.d}</dd>
                </div>
              ))}
            </dl>
            <p className='mt-6 text-[13px] text-[color:var(--text-on-light-muted)]'>See also our <Link href='/terms' className='link-u'>terms</Link> and <Link href='/privacy' className='link-u'>privacy policy</Link>.</p>
          </div>
          <div className='col-span-12 md:col-span-7'>
            <p className='sf-label'>FAQ</p>
            <h2 className='sf-h3 mt-4 font-display'>Questions people ask.</h2>
            <div data-lp='faqs' className='mt-8 border-t border-ink/15'>
              {launchFaq.map((f) => (
                <details key={f.q} data-lp='faq' className='group border-b border-ink/15 py-5'>
                  <summary className='flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[clamp(1.125rem,1.5vw,1.375rem)] font-light tracking-tight'>
                    {f.q}
                    <span aria-hidden className='font-serif text-2xl text-pinktext transition-transform duration-300 group-open:rotate-45'>+</span>
                  </summary>
                  <p className='mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[color:var(--text-on-light-muted)]'>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section data-theme='dark' className='sf-section sf-dark grain' aria-labelledby='lo-apply' style={{ background: 'linear-gradient(160deg, var(--ink-900), var(--purple-700) 55%, var(--color-royal))', paddingBlock: 'clamp(96px,12vw,160px)' }}>
        <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-24' style={{ background: 'linear-gradient(var(--peach-50), transparent)' }} />
        <div className='sf-container'>
          <p className='sf-label'>Apply</p>
          <h2 id='lo-apply' className='sf-h2 sf-h2--md mt-6 font-display'>{offerOpen ? <>Ready to be one of the <span className='font-serif italic text-[color:var(--pink-500)]'>first three?</span></> : 'The founding spots are claimed.'}</h2>
          <p className='sf-body mt-6 max-w-[48ch] text-[color:var(--text-on-dark-muted)]'>{offerOpen ? 'Tell us about your business. We review every application individually before a slot is assigned.' : offer.closedText}</p>
          <div className='mt-10'>{offerOpen ? <SfButton href={applyHref}>{offer.cta}</SfButton> : <SfButton href={offer.closedHref}>{offer.closedCta}</SfButton>}</div>
        </div>
      </section>
    </div>
  );
}
