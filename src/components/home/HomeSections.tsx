import Link from 'next/link';
import { brand } from '@/brand.config';
import { ClipReveal, Fade, Parallax, ScrubText, Words } from '../Reveal';
import { BtnLink, TextLink } from '../ui';
import { INSIGHT_TOPICS, SERVICES, type Service } from '@/lib/siteContent';
import { aboutPreview, finalCta, insightsPreview, intro, problem, servicesIntro, why } from '@/lib/homeContent';

const h2 = 'font-display font-light leading-[0.98] tracking-tightest text-[11vw] md:text-[5.6vw]';

// 2. Introduction: large editorial headline, copy set apart on the right, outlined circles.
export function Intro() {
  return (
    <section data-theme='dark' className='relative overflow-hidden bg-plum px-6 py-24 text-blush md:px-16 md:py-36'>
      <Parallax amount={6} className='pointer-events-none absolute -right-[16vw] -top-[12vw] hidden md:block'>
        <div aria-hidden className='h-[46vw] w-[46vw] rounded-full border border-blush/15' />
      </Parallax>
      <Parallax amount={8} className='pointer-events-none absolute -right-[4vw] top-[6vw] hidden md:block'>
        <div aria-hidden className='h-[28vw] w-[28vw] rounded-full border border-blush/10' />
      </Parallax>
      <Parallax amount={4} className='pointer-events-none absolute bottom-[2vw] left-[6vw] hidden md:block'>
        <div aria-hidden className='h-[12vw] w-[12vw] rounded-full border border-blossom/20' />
      </Parallax>
      <div className='relative grid gap-8 md:grid-cols-12'>
        <p className='eyebrow md:col-span-2'>{intro.eyebrow}</p>
        <ScrubText text={intro.heading} className='font-display text-[11vw] font-light leading-[1] tracking-tightest md:col-span-10 md:text-[6.2vw]' />
      </div>
      <div className='relative mt-12 grid gap-10 md:mt-20 md:grid-cols-12'>
        <Fade className='space-y-5 text-base text-blush/75 md:col-span-4 md:col-start-9 md:text-lg'>
          {intro.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </Fade>
      </div>
    </section>
  );
}

// 3. The problem: customer-focused ledger.
export function Problem() {
  return (
    <section data-theme='dark' className='bg-aubergine px-6 py-24 text-blush md:px-16 md:py-32'>
      <div className='grid gap-6 md:grid-cols-12 md:gap-10'>
        <p className='eyebrow md:col-span-2'>{problem.eyebrow}</p>
        <div className='md:col-span-9'>
          <Words as='h2' text={problem.heading} className={h2} />
          <Fade><p className='mt-6 max-w-xl text-lg text-blush/70'>{problem.lead}</p></Fade>
        </div>
      </div>
      <ol className='mt-12 border-b border-blush/15 md:mt-16'>
        {problem.items.map((it, i) => (
          <li key={it.t}>
            <Fade>
              <div className='group grid gap-3 border-t border-blush/15 py-6 md:grid-cols-12 md:items-baseline md:gap-10 md:py-9'>
                <span className='font-serif text-lg italic text-blossom md:col-span-1'>0{i + 1}</span>
                <h3 className='font-display text-2xl font-light leading-tight tracking-tightest transition-transform duration-700 md:col-span-7 md:text-[2.8vw] md:group-hover:translate-x-3'>{it.t}</h3>
                <p className='text-blush/65 md:col-span-4'>{it.d}</p>
              </div>
            </Fade>
          </li>
        ))}
      </ol>
      <Fade className='mt-10'><BtnLink href={problem.cta.href}>{problem.cta.label}</BtnLink></Fade>
    </section>
  );
}

function Art({ i }: { i: number }) {
  if (i === 0) {
    return (
      <div aria-hidden className='relative mx-auto aspect-[4/3] w-full max-w-[18rem]'>
        <div className='absolute left-0 top-[8%] aspect-square w-[58%] rounded-full border border-blush/35' />
        <div className='absolute right-0 top-[22%] aspect-square w-[58%] rounded-full border border-blush/35' />
      </div>
    );
  }
  if (i === 1) {
    return (
      <div aria-hidden className='mx-auto w-full max-w-[18rem] border border-blush/25'>
        <div className='flex gap-1.5 border-b border-blush/25 p-2.5'>
          {[0, 1, 2].map((k) => <span key={k} className='h-1.5 w-1.5 rounded-full border border-blush/40' />)}
        </div>
        <div className='space-y-2.5 p-4'>
          <div className='h-16 border border-blush/20' />
          <div className='h-1.5 w-2/3 bg-blush/20' />
          <div className='h-1.5 w-1/2 bg-blush/10' />
          <div className='mt-3 h-6 w-24 border border-blossom/60' />
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className='relative mx-auto aspect-[4/3] w-full max-w-[18rem] border border-dashed border-blush/25'>
      <span className='absolute left-[14%] top-[22%] h-2.5 w-2.5 rounded-full border border-blossom' />
      <span className='absolute right-[18%] top-[40%] h-2.5 w-2.5 rounded-full border border-blossom' />
      <span className='absolute bottom-[18%] left-[34%] h-2.5 w-2.5 rounded-full border border-blossom' />
      <span className='absolute left-[18%] top-[28%] w-[60%] rotate-[14deg] border-t border-dashed border-blush/30' />
      <span className='absolute left-[36%] top-[62%] w-[40%] -rotate-[30deg] border-t border-dashed border-blush/30' />
    </div>
  );
}

function ServiceRow({ s, i }: { s: Service; i: number }) {
  return (
    <article id={s.slug} className='grid gap-8 border-t border-blush/15 py-10 last:border-b md:grid-cols-12 md:items-center md:py-14'>
      <div className='md:col-span-7'>
        <Fade>
          <div className='flex items-center gap-4'>
            <span className='font-serif text-2xl italic text-blossom md:text-4xl'>{s.n}</span>
            {!s.live && <span className='border border-blush/25 px-3 py-1 text-[10px] uppercase tracking-[0.22em]'>Coming soon</span>}
          </div>
          <h3 className='mt-4 font-display text-[9vw] font-light leading-[1] tracking-tightest md:text-[3.8vw]'>{s.name}</h3>
          <p className='mt-4 max-w-lg text-lg text-blush/75'>{s.short}</p>
          <ul className='mt-6 max-w-lg text-sm text-blush/70'>
            {s.deliverables.slice(0, 3).map((d) => <li key={d} className='border-t border-blush/15 py-2'>{d}</li>)}
          </ul>
          <div className='mt-8'>
            {s.live ? <BtnLink href={`/services/${s.slug}`}>Explore {s.name.toLowerCase()}</BtnLink> : <TextLink href='/services#ai-automation'>What is coming</TextLink>}
          </div>
        </Fade>
      </div>
      <div className='md:col-span-4 md:col-start-9'>
        <Parallax amount={4}><Art i={i} /></Parallax>
      </div>
    </article>
  );
}

// 4. Services: one connected list, each with its own small visual.
export function ServicesOverview() {
  return (
    <section id='services' data-theme='dark' className='bg-plum px-6 py-24 text-blush md:px-16 md:py-32'>
      <div className='grid gap-6 md:grid-cols-12 md:gap-10'>
        <p className='eyebrow md:col-span-2'>{servicesIntro.eyebrow}</p>
        <Words as='h2' text={servicesIntro.heading} className={`md:col-span-9 ${h2}`} />
      </div>
      <div className='mt-12 md:mt-16'>
        {SERVICES.map((s, i) => <ServiceRow key={s.slug} s={s} i={i} />)}
      </div>
    </section>
  );
}

// 7. Why Sang Froid.
export function Why() {
  return (
    <section data-theme='dark' className='bg-plum px-6 py-24 text-blush md:px-16 md:py-32'>
      <div className='grid gap-10 md:grid-cols-12 md:gap-16'>
        <div className='md:sticky md:top-32 md:col-span-5 md:self-start'>
          <p className='eyebrow'>{why.eyebrow}</p>
          <Words as='h2' text={why.heading} className={`mt-6 ${h2}`} />
        </div>
        <ul className='group/list md:col-span-7'>
          {why.items.map((r, i) => (
            <li key={r} className='border-t border-blush/15 transition-opacity duration-500 group-hover/list:opacity-40 hover:!opacity-100'>
              <Fade delay={i * 0.04}>
                <div className='flex items-baseline gap-6 py-5 md:py-7'>
                  <span className='font-serif text-lg italic text-blossom'>0{i + 1}</span>
                  <span className='font-display text-2xl font-light leading-tight tracking-tightest md:text-[2.6vw]'>{r}</span>
                </div>
              </Fade>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 7. About / the people behind the studio. No invented people: placeholders until introductions are supplied.
export function AboutPreview() {
  return (
    <section data-theme='dark' className='bg-aubergine px-6 py-24 text-blush md:px-16 md:py-32'>
      <p className='eyebrow'>{aboutPreview.eyebrow}</p>
      <Words as='h2' text={aboutPreview.heading} className='mt-6 max-w-[14ch] font-display text-[12vw] font-light leading-[0.95] tracking-tightest md:text-[6.4vw]' />
      <div className='mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-12'>
        <Fade className='space-y-5 text-lg md:col-span-4'>
          {aboutPreview.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className='pt-3'><TextLink href={aboutPreview.cta.href}>{aboutPreview.cta.label}</TextLink></div>
        </Fade>
        {aboutPreview.people.map((p, i) => (
          <Parallax key={p.role} className={i === 0 ? 'md:col-span-3 md:col-start-6' : 'md:col-span-3 md:mt-16'} amount={i === 0 ? 3 : 6}>
            <ClipReveal>
              <div className='flex aspect-[3/4] flex-col justify-end border border-blush/20 bg-blossom/10 p-4'>
                <p className='text-[11px] uppercase tracking-[0.22em] text-blush/80'>{p.role}</p>
                <p className='mt-1 text-[11px] text-blush/50'>{p.note}</p>
              </div>
            </ClipReveal>
          </Parallax>
        ))}
      </div>
    </section>
  );
}

// 8. Insights preview: placeholders until real articles exist.
export function InsightsPreview() {
  return (
    <section data-theme='dark' className='bg-plum px-6 py-24 text-blush md:px-16 md:py-32'>
      <div className='grid gap-10 md:grid-cols-12'>
        <div className='md:col-span-5'>
          <p className='eyebrow'>{insightsPreview.eyebrow}</p>
          <Words as='h2' text={insightsPreview.heading} className={`mt-6 ${h2}`} />
          <Fade><p className='mt-6 max-w-sm text-blush/65'>{insightsPreview.lead}</p></Fade>
        </div>
        <ul className='md:col-span-6 md:col-start-7'>
          {INSIGHT_TOPICS.slice(0, 3).map((t) => (
            <li key={t.title} className='border-t border-blush/15 last:border-b'>
              <Fade>
                <Link href='/insights' className='group block py-6 md:py-8'>
                  <p className='flex justify-between text-[10px] uppercase tracking-[0.22em] text-blush/55'><span>{t.topic}</span><span>Coming soon</span></p>
                  <p className='mt-3 font-display text-2xl font-light leading-tight tracking-tightest transition-transform duration-700 group-hover:translate-x-2 md:text-[2.2vw]'>{t.title}</p>
                </Link>
              </Fade>
            </li>
          ))}
        </ul>
      </div>
      <Fade className='mt-10'><TextLink href={insightsPreview.cta.href}>{insightsPreview.cta.label}</TextLink></Fade>
    </section>
  );
}

// 9. Final CTA. id=contact keeps the protected carousel's #contact link working.
export function FinalCta() {
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  return (
    <section id='contact' data-theme='dark' className='grain atmos relative overflow-hidden bg-aubergine px-6 py-28 text-blush md:px-16 md:py-40'>
      <div className='relative'>
        <Words as='h2' text={finalCta.heading} className='max-w-[14ch] font-display text-[13vw] font-light leading-[0.95] tracking-tightest md:text-[7.4vw]' />
        <div className='mt-12 flex flex-col justify-between gap-8 md:flex-row md:items-end'>
          <Fade><p className='max-w-sm text-lg text-blush/75'>{finalCta.text}</p></Fade>
          <Fade delay={0.1} className='flex flex-wrap items-center gap-x-8 gap-y-5'>
            <BtnLink href={finalCta.cta.href}>{finalCta.cta.label}</BtnLink>
            <a href={hello} className='link-u text-[11px] uppercase tracking-[0.22em]'>Say hello</a>
          </Fade>
        </div>
      </div>
    </section>
  );
}
