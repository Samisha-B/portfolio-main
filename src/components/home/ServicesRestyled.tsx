import { Fade, Parallax, Words } from '../Reveal';
import { BtnLink, TextLink } from '../ui';
import Orb from '../Orb';
import { SERVICES, type Service } from '@/lib/siteContent';
import { servicesIntro } from '@/lib/homeContent';

// Right-hand visuals keep their shapes; strokes are now rgba(255,255,255,.25) with pink highlights.
function Art({ i }: { i: number }) {
  if (i === 0) {
    return (
      <div aria-hidden className='relative mx-auto aspect-[4/3] w-full max-w-[18rem]'>
        <div className='absolute left-0 top-[8%] aspect-square w-[58%] rounded-full border border-white/25' />
        <div className='orb orb-violet absolute right-0 top-[22%] aspect-square w-[58%]' />
      </div>
    );
  }
  if (i === 1) {
    return (
      <div aria-hidden className='mx-auto w-full max-w-[18rem] border border-white/25'>
        <div className='flex gap-1.5 border-b border-white/25 p-2.5'>
          {[0, 1, 2].map((k) => <span key={k} className={`h-1.5 w-1.5 rounded-full border ${k === 0 ? 'border-hot bg-hot' : 'border-white/40'}`} />)}
        </div>
        <div className='space-y-2.5 p-4'>
          <div className='h-16 border border-white/20' />
          <div className='h-1.5 w-2/3 bg-white/25' />
          <div className='h-1.5 w-1/2 bg-white/15' />
          <div className='mt-3 h-6 w-24 rounded-[3px] bg-hot' />
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className='relative mx-auto aspect-[4/3] w-full max-w-[18rem] border border-dashed border-white/25'>
      <span className='absolute left-[14%] top-[22%] h-2.5 w-2.5 rounded-full border border-white/60' />
      <span className='absolute right-[18%] top-[40%] h-3 w-3 rounded-full bg-hot' />
      <span className='absolute bottom-[18%] left-[34%] h-3 w-3 rounded-full border border-hot' />
      <span className='absolute left-[18%] top-[28%] w-[60%] rotate-[14deg] border-t border-dashed border-white/25' />
      <span className='absolute left-[36%] top-[62%] w-[40%] -rotate-[30deg] border-t border-dashed border-hot/60' />
    </div>
  );
}

function ServiceRow({ s, i }: { s: Service; i: number }) {
  return (
    <article id={s.slug} className='group relative grid gap-8 border-t border-white/[0.12] py-10 last:border-b md:grid-cols-12 md:items-center md:py-14'>
      <span aria-hidden className='absolute inset-x-0 top-[-1px] h-px origin-left scale-x-0 bg-hot transition-transform duration-700 group-hover:scale-x-100' />
      <div className='md:col-span-7'>
        <Fade>
          <div className='flex items-center gap-4'>
            <span className='font-serif text-2xl italic text-hot md:text-4xl'>{s.n}</span>
            {!s.live && <span className='rounded-full border border-hot px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-hot'>Coming soon</span>}
          </div>
          <h3 className='mt-4 font-display text-[clamp(2.5rem,3.8vw,3.5rem)] font-light leading-[1] tracking-tightest transition-transform duration-500 ease-out group-hover:translate-x-3'>{s.name}</h3>
          <p className='mt-4 max-w-lg text-base leading-relaxed text-peach/80 md:text-lg'>{s.short}</p>
          <ul className='mt-6 max-w-lg text-[15px] text-peach/85'>
            {s.deliverables.slice(0, 3).map((d) => <li key={d} className='flex items-center gap-3 border-t border-white/[0.12] py-2.5 before:block before:h-px before:w-3 before:shrink-0 before:bg-hot'>{d}</li>)}
          </ul>
          <div className='mt-8'>
            {s.live ? <BtnLink href={`/services/${s.slug}`} tone='dark'>Explore {s.name.toLowerCase()}</BtnLink> : <TextLink href='/services#ai-automation'>What is coming</TextLink>}
          </div>
        </Fade>
      </div>
      <div className='md:col-span-4 md:col-start-9'>
        <Parallax amount={6} className='transition-[filter] duration-500 group-hover:brightness-125'><Art i={i} /></Parallax>
      </div>
    </article>
  );
}

// Services on the aubergine gradient. Header sits on the shared left edge; section padding is clamp(96px, 12vw, 160px) and no more.
export function ServicesRestyled() {
  return (
    <section id='services' data-theme='dark' className='grain grad-plum relative overflow-hidden bg-deep px-6 text-peach md:px-16' style={{ paddingBlock: 'clamp(96px,12vw,160px)' }}>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(40% 45% at 92% 30%, rgba(107,47,192,0.28), transparent 70%), radial-gradient(45% 50% at 0% 100%, rgba(58,22,115,0.5), transparent 70%)' }} />
      <Orb className='right-[5vw] top-[5vw]' size='7vw' amount={18} tone='glass' />
      <div className='relative mx-auto max-w-[1280px]'>
        <p className='eyebrow'>{servicesIntro.eyebrow}</p>
        <Words as='h2' text={servicesIntro.heading} className='mt-5 font-display text-[clamp(3rem,8vw,7rem)] font-light leading-[0.95] tracking-tightest [&_.italic]:text-hot' />
        <div className='mt-12 md:mt-16'>
          {SERVICES.map((s, i) => <ServiceRow key={s.slug} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
