import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import { ClipReveal, Fade } from '@/components/Reveal';
import { BtnLink, TextLink } from '@/components/ui';
import { ABOUT } from '@/lib/siteContent';
import { approach } from '@/lib/homeContent';

export const metadata: Metadata = {
  title: 'About',
  description: 'Sang Froid is a creative digital studio that brings design, development and automation together.',
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero eyebrow='About us' title='Creative minds. Technical thinking.' intro={ABOUT.intro} />
      <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
        <div className='grid gap-12 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
          <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.6vw]'>Why we exist</h2>
          <Fade className='space-y-6 text-lg text-blush/80 md:col-span-7 md:col-start-6'>
            {ABOUT.story.map((p) => <p key={p}>{p}</p>)}
          </Fade>
        </div>
        <div className='grid gap-12 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
          <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.6vw]'>How we work</h2>
          <ul className='md:col-span-7 md:col-start-6'>
            {ABOUT.principles.map((p) => (
              <li key={p.t} className='border-t border-blush/15 py-5'>
                <Fade>
                  <p className='text-xl'>{p.t}</p>
                  <p className='mt-1 text-blush/65'>{p.d}</p>
                </Fade>
              </li>
            ))}
          </ul>
        </div>
        <div className='grid gap-12 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
          <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.6vw]'>Working with us</h2>
          <ol className='md:col-span-7 md:col-start-6'>
            {approach.steps.map((s) => (
              <li key={s.n} className='flex gap-6 border-t border-blush/15 py-4'>
                <span className='font-serif italic text-blossom'>{s.n}</span>
                <span><span className='text-lg'>{s.t}.</span> <span className='text-blush/65'>{s.d}</span></span>
              </li>
            ))}
          </ol>
        </div>
        <div className='grid gap-12 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
          <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.6vw]'>The people</h2>
          <div className='grid gap-6 sm:grid-cols-2 md:col-span-7 md:col-start-6'>
            {ABOUT.people.map((p) => (
              <ClipReveal key={p.role}>
                <div className='flex aspect-[3/4] flex-col justify-end border border-blush/20 bg-blossom/10 p-4'>
                  <p className='text-[11px] uppercase tracking-[0.22em] text-blush/80'>{p.role}</p>
                  <p className='mt-1 text-[11px] text-blush/50'>{p.note}</p>
                </div>
              </ClipReveal>
            ))}
          </div>
        </div>
        <div className='flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-blush/15 pt-14'>
          <BtnLink href='/contact'>Start a project</BtnLink>
          <TextLink href='/work'>View our work</TextLink>
        </div>
      </section>
    </SiteShell>
  );
}
