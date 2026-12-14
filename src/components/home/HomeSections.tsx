import Link from 'next/link';
import { brand } from '@/brand.config';
import { ClipReveal, Fade, Parallax, Words } from '../Reveal';
import { BtnLink, TextLink } from '../ui';
import Orb from '../Orb';
import { INSIGHT_TOPICS, SERVICES, type Service } from '@/lib/siteContent';
import { aboutPreview, finalCta, insightsPreview, problem, servicesIntro, why } from '@/lib/homeContent';

// Italic serif words inside headings render in hot pink.
const h2 = 'font-display font-light leading-[0.98] tracking-tightest text-[11vw] md:text-[5.6vw] [&_.italic]:text-hot';

// Light / dark rhythm after the hero:
// Problem (peach) > Services (dark plum) > gallery (deep plum) > carousel (peach) > Approach (royal plum)
// > Why (peach) > About (ink) > Insights (peach) > Final CTA (dark plum) > Footer.
// Glossy orbs drift at different speeds as parallax decoration.

// 2. The problem: customer-focused ledger on peach cream.
export function Problem() {
  return (
    <section data-theme='light' className='relative overflow-hidden bg-peach px-6 py-24 text-ink md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 45% at 100% 0%, rgba(236,136,173,0.35), transparent 70%), radial-gradient(35% 40% at 0% 100%, rgba(231,187,201,0.5), transparent 70%)' }} />
      <Orb className='-right-[3vw] top-[22%]' size='12vw' amount={16} />
      <Orb className='left-[3vw] bottom-[8%]' size='3.6vw' amount={-22} tone='violet' />
      <div className='relative'>
        <div className='grid gap-6 md:grid-cols-12 md:gap-10'>
          <p className='eyebrow !text-royal md:col-span-2'>{problem.eyebrow}</p>
          <div className='md:col-span-9'>
            <Parallax amount={3}><Words as='h2' text={problem.heading} className={h2} /></Parallax>
            <Fade><p className='mt-6 max-w-xl text-lg text-ink/70'>{problem.lead}</p></Fade>
          </div>
        </div>
        <ol className='mt-12 border-b border-ink/15 md:mt-16'>
          {problem.items.map((it, i) => (
            <li key={it.t}>
              <Fade>
                <div className='group grid gap-3 border-t border-ink/15 py-6 md:grid-cols-12 md:items-baseline md:gap-10 md:py-9'>
                  <span className='font-serif text-lg italic text-violet md:col-span-1'>0{i + 1}</span>
                  <h3 className='font-display text-2xl font-light leading-tight tracking-tightest transition-[transform,color] duration-700 md:col-span-7 md:text-[2.8vw] md:group-hover:translate-x-3 md:group-hover:text-violet'>{it.t}</h3>
                  <p className='text-ink/65 md:col-span-4'>{it.d}</p>
                </div>
              </Fade>
            </li>
          ))}
        </ol>
        <Fade className='mt-10'><BtnLink tone='accent' href={problem.cta.href}>{problem.cta.label}</BtnLink></Fade>
      </div>
    </section>
  );
}

function Art({ i }: { i: number }) {
  if (i === 0) {
    return (
      <div aria-hidden className='relative mx-auto aspect-[4/3] w-full max-w-[18rem]'>
        <div className='absolute left-0 top-[8%] aspect-square w-[58%] rounded-full border border-peach/35' />
        <div className='orb absolute right-0 top-[22%] aspect-square w-[58%] rounded-full' />
      </div>
    );
  }
  if (i === 1) {
    return (
      <div aria-hidden className='mx-auto w-full max-w-[18rem] border border-peach/30'>
        <div className='flex gap-1.5 border-b border-peach/25 p-2.5'>
          {[0, 1, 2].map((k) => <span key={k} className='h-1.5 w-1.5 rounded-full border border-peach/40' />)}
        </div>
        <div className='space-y-2.5 p-4'>
          <div className='h-16 border border-peach/20' />
          <div className='h-1.5 w-2/3 bg-peach/25' />
          <div className='h-1.5 w-1/2 bg-peach/12' />
          <div className='mt-3 h-6 w-24 bg-hot shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]' />
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className='relative mx-auto aspect-[4/3] w-full max-w-[18rem] border border-dashed border-peach/30'>
      <span className='absolute left-[14%] top-[22%] h-2.5 w-2.5 rounded-full border border-peach/60' />
      <span className='orb absolute right-[18%] top-[40%] h-4 w-4 rounded-full' />
      <span className='orb-violet absolute bottom-[18%] left-[34%] h-3.5 w-3.5 rounded-full' />
      <span className='absolute left-[18%] top-[28%] w-[60%] rotate-[14deg] border-t border-dashed border-peach/30' />
      <span className='absolute left-[36%] top-[62%] w-[40%] -rotate-[30deg] border-t border-dashed border-peach/30' />
    </div>
  );
}

function ServiceRow({ s, i }: { s: Service; i: number }) {
  return (
    <article id={s.slug} className='grid gap-8 border-t border-peach/15 py-10 last:border-b md:grid-cols-12 md:items-center md:py-14'>
      <div className='md:col-span-7'>
        <Fade>
          <div className='flex items-center gap-4'>
            <span className='font-serif text-2xl italic text-hot md:text-4xl'>{s.n}</span>
            {!s.live && <span className='border border-bloom/50 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-bloom'>Coming soon</span>}
          </div>
          <h3 className='mt-4 font-display text-[9vw] font-light leading-[1] tracking-tightest md:text-[3.8vw]'>{s.name}</h3>
          <p className='mt-4 max-w-lg text-lg text-dusty'>{s.short}</p>
          <ul className='mt-6 max-w-lg text-sm text-peach/75'>
            {s.deliverables.slice(0, 3).map((d) => <li key={d} className='border-t border-peach/15 py-2'>{d}</li>)}
          </ul>
          <div className='mt-8'>
            {s.live ? <BtnLink href={`/services/${s.slug}`} tone='dark'>Explore {s.name.toLowerCase()}</BtnLink> : <TextLink href='/services#ai-automation'>What is coming</TextLink>}
          </div>
        </Fade>
      </div>
      <div className='md:col-span-4 md:col-start-9'>
        <Parallax amount={6}><Art i={i} /></Parallax>
      </div>
    </article>
  );
}

// 3. Services: dark plum gradient, one connected list, each row with its own small visual.
export function ServicesOverview() {
  return (
    <section id='services' data-theme='dark' className='grad-plum relative overflow-hidden bg-deep px-6 py-24 text-peach md:px-16 md:py-32'>
      <Orb className='right-[4vw] top-[6vw]' size='8vw' amount={20} />
      <div className='relative grid gap-6 md:grid-cols-12 md:gap-10'>
        <p className='eyebrow md:col-span-2'>{servicesIntro.eyebrow}</p>
        <Parallax amount={3} className='md:col-span-9'><Words as='h2' text={servicesIntro.heading} className={h2} /></Parallax>
      </div>
      <div className='relative mt-12 md:mt-16'>
        {SERVICES.map((s, i) => <ServiceRow key={s.slug} s={s} i={i} />)}
      </div>
    </section>
  );
}

// 6. Why Sang Froid, on peach cream.
export function Why() {
  return (
    <section data-theme='light' className='relative overflow-hidden bg-peach px-6 py-24 text-ink md:px-16 md:py-32'>
      <Orb className='-left-[3vw] bottom-[6%]' size='10vw' amount={14} />
      <div className='relative grid gap-10 md:grid-cols-12 md:gap-16'>
        <div className='md:sticky md:top-32 md:col-span-5 md:self-start'>
          <p className='eyebrow !text-royal'>{why.eyebrow}</p>
          <Words as='h2' text={why.heading} className={`mt-6 ${h2}`} />
        </div>
        <ul className='group/list md:col-span-7'>
          {why.items.map((r, i) => (
            <li key={r} className='border-t border-ink/15 transition-opacity duration-500 group-hover/list:opacity-40 hover:!opacity-100'>
              <Fade delay={i * 0.04}>
                <div className='flex items-baseline gap-6 py-5 md:py-7'>
                  <span className='font-serif text-lg italic text-violet'>0{i + 1}</span>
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

// 7. About, on ink plum. No invented people: placeholders until introductions are supplied.
export function AboutPreview() {
  return (
    <section data-theme='dark' className='relative overflow-hidden bg-ink px-6 py-24 text-peach md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 90% 100%, rgba(129,46,163,0.35), transparent 70%), radial-gradient(35% 40% at 0% 0%, rgba(86,33,86,0.5), transparent 70%)' }} />
      <Orb className='right-[6vw] top-[7vw]' size='9vw' amount={18} tone='violet' />
      <Orb className='left-[40vw] bottom-[4vw]' size='3vw' amount={-20} />
      <div className='relative'>
        <p className='eyebrow'>{aboutPreview.eyebrow}</p>
        <Parallax amount={2}><Words as='h2' text={aboutPreview.heading} className='mt-6 max-w-[14ch] font-display text-[12vw] font-light leading-[0.95] tracking-tightest md:text-[6.4vw] [&_.italic]:text-hot' /></Parallax>
        <div className='mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-12'>
          <Fade className='space-y-5 text-lg text-peach/80 md:col-span-4'>
            {aboutPreview.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <div className='pt-3'><TextLink href={aboutPreview.cta.href}>{aboutPreview.cta.label}</TextLink></div>
          </Fade>
          {aboutPreview.people.map((p, i) => (
            <Parallax key={p.role} className={i === 0 ? 'md:col-span-3 md:col-start-6' : 'md:col-span-3 md:mt-16'} amount={i === 0 ? 4 : 9}>
              <ClipReveal>
                <div className='flex aspect-[3/4] flex-col justify-end border border-peach/20 bg-royal/40 p-4'>
                  <p className='text-[11px] uppercase tracking-[0.22em] text-peach/85'>{p.role}</p>
                  <p className='mt-1 text-[11px] text-dusty'>{p.note}</p>
                </div>
              </ClipReveal>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}

// 8. Insights preview on peach cream: placeholders until real articles exist.
export function InsightsPreview() {
  return (
    <section data-theme='light' className='relative overflow-hidden bg-peach px-6 py-24 text-ink md:px-16 md:py-32'>
      <Orb className='-right-[2vw] top-[8%]' size='7vw' amount={16} tone='violet' />
      <div className='relative grid gap-10 md:grid-cols-12'>
        <div className='md:col-span-5'>
          <p className='eyebrow !text-royal'>{insightsPreview.eyebrow}</p>
          <Parallax amount={3}><Words as='h2' text={insightsPreview.heading} className={`mt-6 ${h2}`} /></Parallax>
          <Fade><p className='mt-6 max-w-sm text-ink/65'>{insightsPreview.lead}</p></Fade>
        </div>
        <ul className='md:col-span-6 md:col-start-7'>
          {INSIGHT_TOPICS.slice(0, 3).map((t) => (
            <li key={t.title} className='border-t border-ink/15 last:border-b'>
              <Fade>
                <Link href='/insights' className='group block py-6 md:py-8'>
                  <p className='flex justify-between text-[10px] uppercase tracking-[0.22em] text-ink/60'><span>{t.topic}</span><span className='text-violet'>Coming soon</span></p>
                  <p className='mt-3 font-display text-2xl font-light leading-tight tracking-tightest transition-[transform,color] duration-700 group-hover:translate-x-2 group-hover:text-violet md:text-[2.2vw]'>{t.title}</p>
                </Link>
              </Fade>
            </li>
          ))}
        </ul>
      </div>
      <Fade className='relative mt-10'><TextLink href={insightsPreview.cta.href}>{insightsPreview.cta.label}</TextLink></Fade>
    </section>
  );
}

// 9. Final CTA on dark plum. id=contact keeps the carousel's #contact link working.
export function FinalCta() {
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  return (
    <section id='contact' data-theme='dark' className='grain grad-plum relative overflow-hidden bg-deep px-6 py-28 text-peach md:px-16 md:py-40'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 88% 100%, rgba(234,69,153,0.3), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(129,46,163,0.35), transparent 70%)' }} />
      <Orb className='right-[7vw] top-[24%]' size='15vw' amount={14} />
      <Orb className='left-[6vw] bottom-[10%]' size='4vw' amount={-20} tone='violet' />
      <div className='relative'>
        <Parallax amount={3}><Words as='h2' text={finalCta.heading} className='max-w-[14ch] font-display text-[13vw] font-light leading-[0.95] tracking-tightest md:text-[7.4vw] [&_.italic]:text-hot' /></Parallax>
        <div className='mt-12 flex flex-col justify-between gap-8 md:flex-row md:items-end'>
          <Fade><p className='max-w-sm text-lg text-peach/80'>{finalCta.text}</p></Fade>
          <Fade delay={0.1} className='flex flex-wrap items-center gap-x-8 gap-y-5'>
            <BtnLink tone='accent' href={finalCta.cta.href}>{finalCta.cta.label}</BtnLink>
            <a href={hello} className='link-u text-[11px] uppercase tracking-[0.22em] transition-colors duration-500 hover:text-hot'>Say hello</a>
          </Fade>
        </div>
      </div>
    </section>
  );
}
