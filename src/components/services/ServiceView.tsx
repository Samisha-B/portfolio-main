import Link from 'next/link';
import { Fade, Words } from '../Reveal';
import { SfButton, SfTextLink } from '../sf/Button';
import { processClosing, processStages } from '@/lib/processContent';
import { PROJECTS, type Faq, type Service } from '@/lib/siteContent';
import { executionGroup, relatedTags } from '@/lib/serviceExtras';
import WaitlistForm from './WaitlistForm';

const muted = 'text-[color:var(--text-on-light-muted)]';
const h2 = 'font-display text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.05] tracking-[-0.02em]';
const steps = ['Discovery', 'Strategy', 'Execution', 'QA & Launch', 'Studio Care'];

function Block({ title, children, tone = 'peach' }: { title: string; children: React.ReactNode; tone?: 'peach' | 'pearl' }) {
  return (
    <section data-theme='light' className='sf sf-light paper relative' style={{ paddingBlock: 'clamp(72px,9vw,128px)', background: tone === 'pearl' ? 'var(--color-pearl)' : undefined }}>
      <div className='sf-container grid gap-10 md:grid-cols-12'>
        <h2 className={`${h2} md:col-span-4`}>{title}</h2>
        <div className='md:col-span-7 md:col-start-6'>{children}</div>
      </div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className='border-b sf-hair-l'>
    {items.map((d) => (
      <li key={d} className='flex gap-4 border-t sf-hair-l py-4 text-[clamp(1rem,1.2vw,1.125rem)] leading-snug'>
        <span aria-hidden className='mt-[0.6em] h-px w-4 shrink-0 bg-hot' />{d}
      </li>
    ))}
  </ul>
);

// Shared template for the three service pages: answer-first hero, what is included, how it works, who it is for,
// FAQ (matches the FAQPage schema), related concept work, and a closing CTA (or waitlist while a service is in development).
export default function ServiceView({ s, faqs }: { s: Service; faqs: Faq[] }) {
  const words = s.name.split(' ');
  const title = `${words.slice(0, -1).join(' ')} *${words[words.length - 1]}*`;
  const tags = relatedTags[s.slug] ?? [];
  const related = PROJECTS.filter((p) => p.tags.some((t) => tags.includes(t)));
  const group = processStages.find((x) => x.label === 'Execution')?.groups?.find((g) => g.label === executionGroup[s.slug]);
  const stages = steps.map((l) => processStages.find((x) => x.label === l)).filter(Boolean) as typeof processStages;
  const lead = s.live ? s.quick : `${s.short} ${s.notes}`;

  return (
    <>
      {/* 1. Answer-first hero */}
      <section data-theme='light' className='sf sf-light paper relative overflow-hidden px-0 pb-16 pt-40 md:pb-24 md:pt-52'>
        <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 0% 100%, rgb(var(--c-orchid) / .5), rgb(var(--c-hot) / .10) 45%, transparent 75%)' }} />
        <div className='sf-container relative'>
          <nav aria-label='Breadcrumb' className='text-[11px] font-medium uppercase tracking-[0.18em]'>
            <Link href='/services' className='link-u'>Services</Link><span aria-hidden className='mx-2'>/</span><span aria-current='page'>{s.name}</span>
          </nav>
          <p className='eyebrow mt-8 !text-royal'>Service {s.n}</p>
          <Words as='h1' text={title} className='emph mt-4 max-w-[16ch] font-display text-[clamp(2.5rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.03em]' />
          {!s.live && <p className='sf-chip mt-6 inline-block'>Coming soon · In development</p>}
          <Fade className='relative'>
            <p className='mt-8 max-w-[62ch] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>{lead}</p>
            <div className='mt-10 flex flex-wrap items-center gap-4'>
              {s.live ? <SfButton href='/contact'>Start a project</SfButton> : <SfButton href='#waitlist'>Join the waitlist</SfButton>}
              {s.live ? <SfTextLink href='/work'>See related work</SfTextLink> : <SfTextLink href='/services'>All services</SfTextLink>}
            </div>
          </Fade>
        </div>
      </section>

      {/* 2. What is included */}
      <Block title={s.live ? 'What is included' : 'What we are preparing'} tone='pearl'>
        <Fade>
          <List items={s.deliverables} />
          {s.extras.length > 0 && (
            <>
              <h3 className='mt-12 font-display text-xl font-light'>{s.extrasTitle}</h3>
              <div className='mt-4'><List items={s.extras} /></div>
            </>
          )}
        </Fade>
      </Block>

      {/* 3. How it works: five of the homepage stages, numbered 01-05 on this page */}
      <section data-theme='dark' className='sf sf-dark relative overflow-hidden' style={{ paddingBlock: 'clamp(72px,9vw,128px)', background: 'linear-gradient(160deg, var(--ink-800), var(--color-royal))' }}>
        <div className='sf-container'>
          <p className='eyebrow'>How it works</p>
          <h2 className={`${h2} mt-4 max-w-[18ch]`}>From the first brief to <span className='font-serif italic text-hot'>handover.</span></h2>
          <p className='mt-4 max-w-[62ch] text-[color:var(--text-on-dark-muted)]'>The same five stages we use on every project. Stages and deliverables are scoped to what your project needs, and the scope is agreed before work starts.</p>
          <ol className='mt-12 grid gap-px bg-white/15 md:grid-cols-5'>
            {stages.map((st, i) => (
              <li key={st.n} className='bg-ink/60 p-6'>
                <span className='font-serif text-3xl italic text-hot'>{String(i + 1).padStart(2, '0')}</span>
                <h3 className='mt-3 text-[11px] font-medium uppercase tracking-[0.18em]'>{st.label}</h3>
                <p className='mt-2 font-display text-lg font-light leading-snug'>{st.title}</p>
                {st.label === 'Execution' && group && <p className='mt-3 text-[14px] text-[color:var(--text-on-dark-muted)]'>{group.text}</p>}
                {st.deliverable && <p className='mt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[color:var(--text-on-dark-muted)]'>Deliverable: {st.deliverable}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Who it is for */}
      {s.fit && (
        <Block title='Who it is for'>
          <Fade>
            <p className='text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>{s.fit}</p>
            <p className={`mt-6 max-w-[62ch] text-[15px] ${muted}`}>{s.notes}</p>
          </Fade>
        </Block>
      )}

      {/* 5. FAQ (visible text matches the FAQPage schema exactly) */}
      <Block title='Common questions' tone='pearl'>
        <Fade>
          <div className='border-b sf-hair-l'>
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className='group border-t sf-hair-l py-5'>
                <summary className='flex cursor-pointer list-none items-start justify-between gap-6 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--color-hot)]'>
                  <h3 className='font-display text-lg font-light leading-snug md:text-xl'>{f.q}</h3>
                  <span aria-hidden className='font-serif text-2xl leading-none text-pinktext transition-transform duration-300 group-open:rotate-45'>+</span>
                </summary>
                <p className={`mt-3 max-w-[62ch] ${muted}`}>{f.a}</p>
              </details>
            ))}
          </div>
        </Fade>
      </Block>

      {/* 6. Related concept work */}
      {related.length > 0 && (
        <section data-theme='light' className='sf sf-light paper relative' style={{ paddingBlock: 'clamp(72px,9vw,128px)' }}>
          <div className='sf-container'>
            <h2 className={h2}>Related concept work</h2>
            <p className={`mt-3 max-w-[56ch] text-[15px] ${muted}`}>These are concept projects, not client work. Each shows how we would approach this kind of service.</p>
            <ul className='mt-10 grid gap-6 md:grid-cols-3'>
              {related.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className='group block h-full rounded-3xl border border-royal/20 bg-pearl p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-hot'>
                    <span className='sf-chip'>Concept project</span>
                    <p className='mt-6 font-serif text-3xl italic leading-none text-royal'>{p.name}</p>
                    <p className='mt-3 text-[11px] font-medium uppercase tracking-[0.18em]'>{p.industry}</p>
                    <p className={`mt-3 text-[15px] ${muted}`}>{p.desc}</p>
                    <span aria-hidden className='mt-6 inline-block font-serif text-xl transition-transform duration-500 group-hover:translate-x-2'>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 7. Closing: CTA, or the waitlist while the service is in development */}
      <section id={s.live ? undefined : 'waitlist'} data-theme={s.live ? 'dark' : 'light'} className={`sf paper relative overflow-hidden ${s.live ? 'sf-dark' : 'sf-light'}`} style={{ paddingBlock: 'clamp(72px,9vw,128px)', background: s.live ? 'linear-gradient(160deg, var(--ink-800), var(--color-royal))' : undefined }}>
        <div className='sf-container grid gap-10 md:grid-cols-12 md:items-center'>
          <div className='md:col-span-6'>
            <h2 className='font-display text-[clamp(2rem,4.4vw,3.75rem)] font-light leading-[1] tracking-[-0.03em]'>
              {s.live ? <>Let&rsquo;s talk about your <span className='font-serif italic text-hot'>project.</span></> : <>Be first to hear when it <span className='font-serif italic text-royal'>opens.</span></>}
            </h2>
            <p className={`mt-5 max-w-[44ch] ${s.live ? 'text-[color:var(--text-on-dark-muted)]' : muted}`}>{s.live ? `Tell us about your business and we will suggest a relevant next step. Prefer chat? ${processClosing.text}` : 'Leave your details and we will email you once automation work is defined, tested and ready to offer. We will not use your address for anything else.'}</p>
            {s.live && (
              <div className='mt-8 flex flex-wrap items-center gap-4'>
                <SfButton href='/contact'>Start a project</SfButton>
                <SfButton href='/services' variant='ghost' arrow={false}>All services</SfButton>
              </div>
            )}
          </div>
          {!s.live && <div className='md:col-span-5 md:col-start-8'><WaitlistForm /></div>}
        </div>
      </section>
    </>
  );
}
