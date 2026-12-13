'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { brand } from '@/brand.config';
import { Magnetic } from './Interactions';
import Parallax from './Parallax';
import { ClipReveal, Fade, Words, reduced } from './Reveal';

export function Intro() {
  return (
    <section className='relative overflow-hidden bg-blush px-6 py-32 text-plum md:px-16 md:py-48'>
      <Parallax speed={14} className='pointer-events-none absolute -right-24 top-10'>
        <div aria-hidden className='h-72 w-72 animate-spin rounded-full border border-plum/30 [animation-duration:30s]' />
      </Parallax>
      <Parallax speed={-10} className='pointer-events-none absolute -left-10 bottom-10'>
        <div aria-hidden className='h-40 w-40 rounded-full bg-blossom' />
      </Parallax>
      <p className='eyebrow !text-plum/70'>Who we are</p>
      <Words as='h2' text='GOOD BUSINESSES DESERVE BETTER DIGITAL EXPERIENCES.' className='mt-8 max-w-6xl font-display text-5xl uppercase leading-[0.95] md:text-8xl' />
      <div className='mt-16 grid gap-10 md:grid-cols-12'>
        <Fade className='space-y-6 text-lg md:col-span-5 md:col-start-8 md:text-xl'>
          <p>We help businesses build a stronger digital presence through thoughtful branding, purposeful websites and practical technology.</p>
          <p>A brand should be recognisable. A website should make it easier for customers to understand, trust and choose you. Technology should reduce friction, not add complexity.</p>
        </Fade>
      </div>
    </section>
  );
}

const problems = [
  ['Hard to recognise', 'An inconsistent identity makes a good business easy to forget.'],
  ['Difficult to understand or book', 'A site that only looks good leaves customers relying on DMs to find basic answers.'],
  ['Buried in repetitive admin', 'Disconnected tools and manual follow-ups slow everything down.'],
];

export function Problem() {
  return (
    <section className='relative overflow-hidden bg-blossom px-6 py-28 text-plum md:px-16 md:py-40'>
      <Parallax speed={18} className='pointer-events-none absolute right-[6%] top-10'>
        <div aria-hidden className='h-24 w-24 rounded-full border border-plum/40 md:h-40 md:w-40' />
      </Parallax>
      <p className='eyebrow !text-plum/70'>Sound familiar?</p>
      <Words as='h2' text='THREE THINGS HOLDING GOOD BUSINESSES BACK.' className='mt-8 max-w-5xl font-display text-4xl uppercase leading-[0.95] md:text-7xl' />
      <div className='mt-16 grid gap-10 md:grid-cols-3'>
        {problems.map(([t, d], i) => (
          <Fade key={t} delay={i * 0.1}>
            <div className='border-t border-plum/30 pt-5'>
              <span className='font-display text-5xl text-peony md:text-7xl'>0{i + 1}</span>
              <h3 className='mt-3 font-display text-2xl uppercase md:text-3xl'>{t}</h3>
              <p className='mt-3 text-plum/80'>{d}</p>
            </div>
          </Fade>
        ))}
      </div>
      <a href='#services' className='mt-14 inline-block rounded-full bg-plum px-8 py-4 text-xs uppercase tracking-widest text-blush'>See how we help</a>
    </section>
  );
}

const services = [
  {
    n: '01',
    t: 'Brand Identity',
    tag: '',
    d: 'A recognisable, consistent and credible brand presence across every customer touchpoint.',
    items: ['Logo and approved variations', 'Colour palette and typography', 'Basic brand usage guidance', 'Three pinned Instagram posts', 'Exported asset handover'],
  },
  {
    n: '02',
    t: 'Website Design & Development',
    tag: '',
    d: 'A central online presence where customers understand your offer and take action. Functionality depends on project scope.',
    items: ['Discovery and site structure', 'Custom responsive design', 'Forms, booking or e-commerce (by scope)', 'Integrations where agreed', 'Basic technical SEO', 'Testing, deployment and handover'],
  },
  {
    n: '03',
    t: 'AI & Business Automation',
    tag: 'In development',
    d: 'Practical workflows that reduce repetitive admin. Discovery-led, and not yet a ready-to-buy service.',
    items: ['Enquiry routing and lead capture', 'Appointment reminders', 'Scoped support assistants', 'Integrations between business tools'],
  },
];

export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id='services' className='bg-plum px-6 py-32 text-blush md:px-16'>
      <p className='eyebrow'>What we do</p>
      <div className='mt-12 border-t border-blush/20'>
        {services.map((s, i) => (
          <div key={s.n} className='border-b border-blush/20' onMouseEnter={() => setOpen(i)}>
            <button className='flex w-full flex-wrap items-baseline gap-4 py-8 text-left md:gap-12' aria-expanded={open === i} onClick={() => setOpen(i)} data-cursor>
              <span className='font-display text-5xl text-peony md:text-8xl'>{s.n}</span>
              <h3 className={`font-display text-3xl uppercase leading-none transition-transform duration-700 md:text-7xl ${open === i ? 'translate-x-4 text-blossom' : ''}`}>{s.t}</h3>
              {s.tag && <span className='rounded-full border border-blossom/60 px-3 py-1 text-[10px] uppercase tracking-widest text-blossom'>{s.tag}</span>}
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }} className='overflow-hidden'>
                  <div className='pb-10 md:pl-48'>
                    <p className='max-w-xl text-lg text-blush/80'>{s.d}</p>
                    <ul className='mt-6 flex flex-wrap gap-2'>
                      {s.items.map((it) => (
                        <li key={it} className='rounded-full border border-peony/60 px-4 py-2 text-xs uppercase tracking-widest'>{it}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

const reasons = [
  'Design that makes an impression.',
  'Technology that solves actual problems.',
  'Websites built around business objectives.',
  'Creative thinking backed by technical execution.',
  'Personal attention rather than cookie-cutter solutions.',
  'Systems designed to grow alongside businesses.',
];

export function Why() {
  return (
    <section className='bg-plum px-6 py-32 text-blush md:px-16'>
      <p className='eyebrow'>Why {brand.name}?</p>
      <Words as='h2' text='NOT JUST ANOTHER AGENCY.' className='mt-8 font-display text-5xl uppercase leading-[0.95] md:text-9xl' />
      <ul className='mt-20 space-y-2'>
        {reasons.map((r, i) => (
          <Fade key={r} delay={i * 0.04}>
            <li data-cursor className={`group flex items-baseline gap-6 border-t border-blush/20 py-6 transition-all duration-500 hover:pl-6 hover:text-blossom ${i % 2 ? 'md:ml-24' : ''}`}>
              <span className='text-xs tracking-widest text-peony'>0{i + 1}</span>
              <span className='font-display text-2xl md:text-5xl'>{r}</span>
            </li>
          </Fade>
        ))}
      </ul>
    </section>
  );
}

const steps = [
  ['01', 'Discover', 'We learn about your business, your customers and what is not working today, so every later decision has a reason.'],
  ['02', 'Define', 'We agree the scope, structure and priorities: what gets built, in what order, and what you need to provide.'],
  ['03', 'Design', 'Identity and layouts take shape. You review, we refine, and nothing is built until the direction feels right.'],
  ['04', 'Build', 'Responsive development, agreed functionality and integrations, tested on real screens and slower connections.'],
  ['05', 'Launch', 'We deploy, check everything end to end, and hand over files, access and documentation so you stay in control.'],
];

export function Process() {
  const line = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reduced()) {
      gsap.set(line.current, { scaleY: 1 });
      return;
    }
    const t = gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top 70%', end: 'bottom 70%', scrub: true } });
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, []);
  return (
    <section id='process' className='bg-blush px-6 py-32 text-plum md:px-16'>
      <p className='eyebrow !text-plum/70'>Our process</p>
      <Words as='h2' text='FROM IDEA TO SOMETHING REAL.' className='mt-8 max-w-5xl font-display text-5xl uppercase leading-[0.95] md:text-8xl' />
      <div ref={wrap} className='relative mt-20 pl-10 md:pl-24'>
        <div className='absolute bottom-0 left-2 top-0 w-px bg-plum/15' />
        <div ref={line} className='absolute bottom-0 left-2 top-0 w-px origin-top bg-peony' style={{ width: 2 }} />
        <ol className='space-y-20'>
          {steps.map(([n, t, d], i) => (
            <li key={n}>
              <Fade>
                <Parallax speed={i % 2 ? 5 : -5}>
                  <span className='font-display text-6xl text-peony md:text-8xl'>{n}</span>
                </Parallax>
                <h3 className='mt-2 font-display text-3xl uppercase md:text-5xl'>{t}</h3>
                <p className='mt-3 max-w-lg text-lg text-plum/80'>{d}</p>
              </Fade>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id='about' className='bg-plum px-6 py-32 text-blush md:px-16'>
      <p className='eyebrow'>About us</p>
      <Words as='h2' text='CREATIVE MINDS. TECHNICAL THINKING.' className='mt-8 max-w-5xl font-display text-5xl uppercase leading-[0.95] md:text-8xl' />
      <div className='mt-16 grid gap-10 md:grid-cols-12'>
        <Fade className='space-y-6 text-lg md:col-span-5'>
          <p>{brand.name} is a creative-technology studio that brings design, development and automation together under one roof.</p>
          <p className='text-blush/70'>One designs, one builds, so what looks right also works right.</p>
        </Fade>
        <Parallax speed={8} className='md:col-span-3 md:col-start-7'>
          <ClipReveal>
            <div className='flex aspect-[3/4] flex-col justify-end bg-peony p-5 text-plum'>
              <p className='text-xs uppercase tracking-widest'>The designer</p>
              <p className='mt-3 text-sm'>Visual composition, typography, colour, identity systems, layouts and art direction.</p>
            </div>
          </ClipReveal>
        </Parallax>
        <Parallax speed={-8} className='md:col-span-3 md:mt-24'>
          <ClipReveal>
            <div className='flex aspect-[3/4] flex-col justify-end bg-blossom p-5 text-plum'>
              <p className='text-xs uppercase tracking-widest'>The techie</p>
              <p className='mt-3 text-sm'>Systems, code, integrations, automation logic, data flow and deployment.</p>
            </div>
          </ClipReveal>
        </Parallax>
      </div>
    </section>
  );
}

const proof = ['Clear scope', 'Thoughtful decisions', 'Responsive build', 'Documented handover', 'Transparent communication'];

export function Trust() {
  return (
    <section className='bg-blossom px-6 py-32 text-plum md:px-16'>
      <p className='eyebrow !text-plum/70'>Trust</p>
      <Words as='h2' text='PROOF COMES FROM HOW WE WORK.' className='mt-8 max-w-5xl font-display text-5xl uppercase leading-[0.95] md:text-8xl' />
      <Fade><p className='mt-8 max-w-xl text-lg text-plum/80'>We are an early-stage studio. The projects on this site are clearly labelled concepts, and real client work and testimonials will be added only with permission.</p></Fade>
      <ul className='mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5'>
        {proof.map((p, i) => (
          <Fade key={p} delay={i * 0.08}>
            <li className='h-full rounded-2xl border border-plum/20 bg-blush/60 p-5'>
              <span className='text-xs tracking-widest text-peony'>0{i + 1}</span>
              <p className='mt-3 font-display text-2xl uppercase'>{p}</p>
            </li>
          </Fade>
        ))}
      </ul>
    </section>
  );
}

export function FinalCta() {
  const hello = brand.email ? `mailto:${brand.email}` : '#contact';
  return (
    <section className='grain relative overflow-hidden bg-plum px-6 py-40 text-center text-blush md:px-16 md:py-56'>
      <div aria-hidden className='pointer-events-none absolute left-1/2 top-1/2 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2'>
        <Parallax speed={15} className='h-full w-full'>
          <div className='h-full w-full rounded-full bg-peony/20 blur-3xl' />
        </Parallax>
      </div>
      <div className='relative'>
        <Words as='h2' text='HAVE SOMETHING GOOD IN MIND?' className='mx-auto max-w-6xl font-display text-5xl uppercase leading-[0.95] md:text-9xl' />
        <Fade><p className='mx-auto mt-10 max-w-md text-lg text-blush/80'>Tell us what you are building and we will suggest a relevant next step.</p></Fade>
        <div className='mt-12 flex flex-wrap items-center justify-center gap-4'>
          <Magnetic strength={0.5}><a href='#contact' className='inline-block rounded-full bg-peony px-10 py-5 text-xs font-medium uppercase tracking-widest text-plum'>Tell us about your project</a></Magnetic>
          <Magnetic strength={0.5}><a href={hello} className='inline-block rounded-full border border-blush/60 px-10 py-5 text-xs uppercase tracking-widest'>Say hello</a></Magnetic>
        </div>
      </div>
    </section>
  );
}
