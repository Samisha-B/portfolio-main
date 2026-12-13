'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Tilt } from './Interactions';
import { Words } from './Reveal';

// IMPORTANT: every entry below is a labelled CONCEPT, not a client project.
// Replace with real work (add `href`, label 'Client work') only when it exists and is approved.
const projects = [
  { name: 'Flowdesk', industry: 'Workflow automation', services: 'Dashboard, interface states', label: 'Interface concept', desc: 'A workflow automation dashboard with clear system diagrams and interface states.', bg: 'from-plum to-peony' },
  { name: 'Atelier Bloom', industry: 'Beauty & wellness', services: 'Brand identity, service website', label: 'Self-initiated concept', desc: 'A premium beauty and wellness identity with editorial typography and service website screens.', bg: 'from-blossom to-plum' },
  { name: 'Sugar Stack', industry: 'Food & dessert', services: 'Brand system, packaging', label: 'Self-initiated concept', desc: 'A bold dessert brand system with packaging mockups and a mascot-led graphic language.', bg: 'from-peony to-blossom' },
  { name: 'Studio Form', industry: 'Architecture & interiors', services: 'Website, project gallery', label: 'Self-initiated concept', desc: 'A minimal studio website with grid-led layouts and a project gallery.', bg: 'from-blush to-peony' },
  { name: 'Nailroom Booking', industry: 'Beauty services', services: 'Booking website', label: 'Concept build', desc: 'A service-business booking site with service selection, availability and enquiry.', bg: 'from-blossom to-peony' },
  { name: 'Harbor Table', industry: 'Restaurant', services: 'Website, reservation enquiry', label: 'Self-initiated concept', desc: 'A neighbourhood restaurant site with menu, hours and a reservation enquiry form.', bg: 'from-plum to-blossom' },
];

export default function Work() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      gsap.to(el, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
      // Parallax inside each card: the label drifts against the scroll
      gsap.utils.toArray<HTMLElement>('[data-card-label]').forEach((l) => {
        gsap.fromTo(l, { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top top', end: () => '+=' + dist(), scrub: true, invalidateOnRefresh: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id='work' ref={sec} className='overflow-hidden bg-blush py-24 text-plum md:flex md:h-screen md:flex-col md:justify-center md:py-0'>
      <div className='px-6 md:px-16'>
        <p className='eyebrow !text-plum/70'>Selected work</p>
        <Words as='h2' text='LESS TALK. MORE SHOW.' className='mt-4 font-display text-5xl uppercase leading-[0.95] md:text-8xl' />
        <p className='mt-4 max-w-xl text-sm text-plum/70'>A selection of self-initiated concepts exploring what thoughtful digital experiences can do. These are not client projects; real case studies will be added with permission.</p>
      </div>
      <div ref={track} className='mt-10 flex snap-x gap-8 overflow-x-auto px-6 pb-6 md:w-max md:overflow-visible md:px-16'>
        {projects.map((p) => (
          <Tilt key={p.name} className='group w-[80vw] shrink-0 snap-center md:w-[34vw]'>
            <div className='overflow-hidden rounded-2xl border border-plum/20 bg-white/40'>
              <div className='flex items-center gap-1.5 border-b border-plum/10 px-4 py-3'>
                <span className='h-2.5 w-2.5 rounded-full bg-plum/30' />
                <span className='h-2.5 w-2.5 rounded-full bg-plum/30' />
                <span className='h-2.5 w-2.5 rounded-full bg-plum/30' />
                <span className='ml-3 rounded-full bg-plum/10 px-3 py-0.5 text-[10px] uppercase tracking-widest'>{p.label}</span>
              </div>
              <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.bg}`}>
                <div data-card-label className='absolute inset-0 flex items-end p-6 font-display text-4xl uppercase leading-none text-blush transition-transform duration-700 group-hover:scale-110 md:text-5xl'>{p.industry}</div>
              </div>
            </div>
            <h3 className='mt-4 font-display text-2xl uppercase'>{p.name}</h3>
            <p className='text-xs uppercase tracking-widest text-plum/70'>{p.industry} · {p.services}</p>
            <p className='mt-2 max-w-sm text-sm'>{p.desc}</p>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
