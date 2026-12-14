import Link from 'next/link';
import { brand } from '@/brand.config';
import { ClipReveal, Fade, Parallax, Words } from '../Reveal';
import { BtnLink, TextLink } from '../ui';
import Orb from '../Orb';
import { INSIGHT_TOPICS, SERVICES, type Service } from '@/lib/siteContent';
import { aboutPreview, finalCta, insightsPreview, servicesIntro, why } from '@/lib/homeContent';

// Italic serif words inside headings use the accent (Soft Orchid on dark; Royal Violet on an orchid
// highlighter swipe inside light sections, see globals.css).
const h2 = 'font-display font-light leading-[0.98] tracking-tightest text-[11vw] md:text-[5.6vw] [&_.italic]:text-hot';

// Dark / light rhythm after the hero:
// Problem (Lavender White, see ProblemSection) > Services (Deep Plum) > gallery (Royal Violet) > carousel (Champagne)
// > Approach (Deep Plum) > Why (Champagne) > About (Deep Plum) > Insights (Lavender White) > Final CTA (Plum) > Footer (Plum).
// Dark sections carry film grain, light sections carry paper grain. Glossy orbs are sparse: at most two per section.

function Art({ i }: { i: number }) {
  if (i === 0) {
    return (
      <div aria-hidden className='relative mx-auto aspect-[4/3] w-full max-w-[18rem]'>
        <div className='absolute left-0 top-[8%] aspect-square w-[58%] rounded-full border border-peach/35' />
        <div className='orb orb-violet absolute right-0 top-[22%] aspect-square w-[58%]' />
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
          <div className='mt-3 h-6 w-24 rounded-[3px] bg-royal shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]' />
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden className='relative mx-auto aspect-[4/3] w-full max-w-[18rem] border border-dashed border-peach/30'>
      <span className='absolute left-[14%] top-[22%] h-2.5 w-2.5 rounded-full border border-peach/60' />
      <span className='orb orb-violet absolute right-[18%] top-[40%] h-4 w-4' />
      <span className='orb orb-glass absolute bottom-[18%] left-[34%] h-4 w-4' />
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

// 3. Services: Deep Plum gradient with lit corners, glossy objects and film grain.
export function ServicesOverview() {
  return (
    <section id='services' data-theme='dark' className='grain grad-plum relative overflow-hidden bg-deep px-6 py-24 text-peach md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(40% 45% at 92% 8%, rgba(185,138,213,0.14), transparent 70%), radial-gradient(45% 50% at 0% 100%, rgba(113,53,163,0.45), transparent 70%), radial-gradient(22% 25% at 70% 60%, rgba(217,190,232,0.05), transparent 70%)' }} />
      <Orb className='right-[5vw] top-[5vw]' size='7vw' amount={18} tone='glass' />
      <Orb className='left-[3vw] bottom-[8%]' size='2.6vw' amount={-20} tone='chrome' depth={1.8} float={7} />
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

// 6. Why Sang Froid, on Champagne with paper grain.
export function Why() {
  return (
    <section data-theme='light' className='paper relative overflow-hidden bg-blush px-6 py-24 text-ink md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(38% 45% at 0% 100%, rgba(185,138,213,0.25), transparent 70%)' }} />
      <Orb className='-left-[2vw] bottom-[8%]' size='8vw' amount={14} tone='violet' />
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
                  <span className='font-serif text-lg italic text-royal'>0{i + 1}</span>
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

// 7. About, on Deep Plum. No invented people: placeholders until introductions are supplied.
export function AboutPreview() {
  return (
    <section data-theme='dark' className='grain relative overflow-hidden bg-ink px-6 py-24 text-peach md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 90% 100%, rgba(113,53,163,0.5), transparent 70%), radial-gradient(30% 35% at 8% 0%, rgba(185,138,213,0.08), transparent 70%)' }} />
      <Orb className='right-[5vw] top-[6vw]' size='8vw' amount={18} tone='plum' />
      <Orb className='left-[42vw] bottom-[4vw]' size='2.6vw' amount={-20} tone='glass' depth={1.8} float={7} />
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
                <div className='card-lift img-zoom flex aspect-[3/4] flex-col justify-end border border-peach/20 bg-royal/40 p-4'>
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

// 8. Insights preview on Lavender White: placeholders until real articles exist.
export function InsightsPreview() {
  return (
    <section data-theme='light' className='paper relative overflow-hidden bg-peach px-6 py-24 text-ink md:px-16 md:py-32'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(34% 40% at 100% 0%, rgba(213,139,170,0.18), transparent 70%)' }} />
      <Orb className='-right-[1vw] top-[8%]' size='5vw' amount={16} tone='plum' />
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
                  <p className='flex justify-between text-[10px] uppercase tracking-[0.22em] text-ink/60'><span>{t.topic}</span><span className='text-royal'>Coming soon</span></p>
                  <p className='mt-3 font-display text-2xl font-light leading-tight tracking-tightest transition-[transform,color] duration-700 group-hover:translate-x-2 group-hover:text-hot md:text-[2.2vw]'>{t.title}</p>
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

// 9. Final CTA on plum with a violet-lit corner. id=contact keeps the carousel's #contact link working.
export function FinalCta() {
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  return (
    <section id='contact' data-theme='dark' className='grain grad-plum relative overflow-hidden bg-deep px-6 py-28 text-peach md:px-16 md:py-40'>
      <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 88% 100%, rgba(113,53,163,0.5), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(61,29,78,0.85), transparent 70%)' }} />
      <Orb className='right-[7vw] top-[22%]' size='13vw' amount={14} tone='violet' />
      <Orb className='left-[6vw] bottom-[10%]' size='3.4vw' amount={-20} tone='glass' depth={1.8} float={7} />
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
