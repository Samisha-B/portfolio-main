import ScrollReveal, { AccentText } from './ScrollReveal';
import { ClipReveal, Parallax } from './Reveal';
import { firstSection as s } from '@/lib/homeContent';

// First content section after the hero. Same background as the hero's end state,
// so the pinned hero hands off with no visible seam. Copy lives in src/lib/homeContent.ts.
export default function FirstContentSection() {
  return (
    <section data-theme='dark' className='relative overflow-hidden bg-sf-plum px-6 py-28 text-sf-cream md:px-16 md:py-44'>
      <Parallax amount={8} className='pointer-events-none absolute -right-[10vw] top-[6%] hidden md:block'>
        <div aria-hidden className='h-[34vw] w-[34vw] rounded-full border border-sf-violet/40' style={{ background: 'radial-gradient(closest-side, rgba(141,75,232,0.22), transparent 75%)' }} />
      </Parallax>

      <ScrollReveal className='relative grid gap-10 md:grid-cols-12'>
        <p data-reveal className='eyebrow md:col-span-2'>{s.eyebrow}</p>
        <h2 data-reveal className='font-display text-[11vw] font-light leading-[1] tracking-tightest md:col-span-9 md:text-[5.4vw]'>
          <AccentText text={s.heading} />
        </h2>
      </ScrollReveal>

      <div className='relative mt-16 grid gap-12 md:mt-28 md:grid-cols-12'>
        <ScrollReveal className='space-y-6 text-base text-sf-cream/75 md:col-span-4 md:text-lg'>
          {s.paragraphs.map((p) => (
            <p key={p} data-reveal>{p}</p>
          ))}
        </ScrollReveal>
        <div className='md:col-span-6 md:col-start-7'>
          <ClipReveal className='aspect-[4/3] rounded-2xl'>
            <div
              className='h-full w-full'
              style={{ backgroundImage: `url(${s.image.src}), linear-gradient(135deg, #8D4BE8, #35104F 60%, #170B1D)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            />
          </ClipReveal>
          <p className='mt-3 text-[11px] uppercase tracking-[0.22em] text-sf-cream/50'>{s.image.caption}</p>
        </div>
      </div>

      <ScrollReveal scale={0.96} className='relative mt-20 grid gap-5 md:mt-32 md:grid-cols-3'>
        {s.pillars.map((p) => (
          <article key={p.n} data-reveal className='rounded-2xl border border-sf-cream/15 bg-sf-cream/[0.04] p-7 md:p-9'>
            <span className='font-serif text-2xl italic text-sf-pink'>{p.n}</span>
            <h3 className='mt-5 font-display text-3xl font-light tracking-tightest'>{p.title}</h3>
            <p className='mt-3 text-sf-cream/70'>{p.text}</p>
          </article>
        ))}
      </ScrollReveal>
    </section>
  );
}
