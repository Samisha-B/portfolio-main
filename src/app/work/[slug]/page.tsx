import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { Fade, Words } from '@/components/Reveal';
import { SfButton, SfTextLink } from '@/components/sf/Button';
import { PROJECTS, PROJECT_NOTE, SERVICES } from '@/lib/siteContent';
import { conceptTones } from '@/lib/conceptTones';
import { relatedSlugs, relatedTags } from '@/lib/serviceExtras';
import { breadcrumbLd, conceptWorkLd, graph, pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = PROJECTS.find((x) => x.slug === params.slug);
  return p ? pageMetadata({ title: `${p.name} (Concept Project) | Sang Froid`, description: `${p.desc} A self-initiated concept, not client work.`, path: `/work/${p.slug}` }) : {};
}

const muted = 'text-[color:var(--text-on-light-muted)]';
const h2 = 'font-display text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.05] tracking-[-0.02em]';

function Block({ title, children, pearl = false }: { title: string; children: React.ReactNode; pearl?: boolean }) {
  return (
    <section data-theme='light' className='sf sf-light paper relative' style={{ paddingBlock: 'clamp(56px,7vw,104px)', background: pearl ? 'var(--color-pearl)' : undefined }}>
      <div className='sf-container grid gap-8 md:grid-cols-12'>
        <h2 className={`${h2} md:col-span-4`}>{title}</h2>
        <div className='md:col-span-7 md:col-start-6'>{children}</div>
      </div>
    </section>
  );
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = PROJECTS.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const related = PROJECTS.filter((x) => x.slug !== p.slug).slice(0, 2);
  // Every concept links to the service(s) it demonstrates.
  const services = SERVICES.filter((s) => (relatedTags[s.slug] ?? []).some((t) => p.tags.includes(t)) || (relatedSlugs[s.slug] ?? []).includes(p.slug));
  const path = `/work/${p.slug}`;
  const ld = graph(
    conceptWorkLd({ name: p.name, description: p.desc, path, about: services.map((s) => s.name) }),
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }, { name: p.name, path }]),
  );
  const tone = conceptTones[p.slug] ?? 'bg-mid text-orchid';

  return (
    <SiteShell>
      <JsonLd data={ld} />

      {/* Hero: concept label, name, one sentence, and the concept card */}
      <section data-theme='light' className='sf sf-light paper relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-52'>
        <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 0% 100%, rgb(var(--c-orchid) / .5), rgb(var(--c-hot) / .10) 45%, transparent 75%)' }} />
        <div className='sf-container relative grid items-center gap-12 md:grid-cols-12'>
          <div className='md:col-span-7'>
            <nav aria-label='Breadcrumb' className='text-[11px] font-medium uppercase tracking-[0.18em]'>
              <Link href='/work' className='link-u'>Work</Link><span aria-hidden className='mx-2'>/</span><span aria-current='page'>{p.name}</span>
            </nav>
            <p className='sf-chip mt-8 inline-block'>Concept project</p>
            <Words as='h1' text={p.name} className='mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] font-light leading-[0.95] tracking-[-0.03em]' />
            <Fade>
              <p className='mt-6 max-w-[56ch] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>{p.desc}</p>
              <p className={`mt-6 max-w-[56ch] text-[14px] ${muted}`}>{PROJECT_NOTE}</p>
              <div className='mt-8 flex flex-wrap items-center gap-6'>
                <SfButton href='/contact'>Discuss a similar project</SfButton>
                <SfTextLink href='/work'>All work</SfTextLink>
              </div>
            </Fade>
          </div>
          <div aria-hidden className='md:col-span-4 md:col-start-9'>
            <div className={`flex aspect-[4/5] flex-col justify-between rounded-3xl p-6 shadow-[0_30px_60px_-30px_rgb(var(--c-glow)/0.5)] ${tone}`}>
              <span className='text-[11px] font-medium uppercase tracking-[0.18em] opacity-80'>Concept</span>
              <div>
                <p className='font-serif text-4xl italic leading-[0.95]'>{p.name}</p>
                <p className='mt-3 text-[11px] font-medium uppercase tracking-[0.18em] opacity-80'>{p.industry}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Block title='The challenge' pearl><Fade><p className='text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>{p.challenge}</p></Fade></Block>
      <Block title='The approach'><Fade><p className='text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>{p.approach}</p></Fade></Block>
      <Block title='What we delivered' pearl>
        <Fade>
          <ul className='border-b sf-hair-l'>
            {p.delivered.map((d) => (
              <li key={d} className='flex gap-4 border-t sf-hair-l py-4 text-[clamp(1rem,1.2vw,1.125rem)] leading-snug'>
                <span aria-hidden className='mt-[0.6em] h-px w-4 shrink-0 bg-hot' />{d}
              </li>
            ))}
          </ul>
        </Fade>
      </Block>
      {services.length > 0 && (
        <Block title='Services demonstrated'>
          <Fade>
            <ul className='border-b sf-hair-l'>
              {services.map((s) => (
                <li key={s.slug} className='border-t sf-hair-l py-4'>
                  <Link href={`/services/${s.slug}`} className='group flex items-center justify-between gap-6 font-display text-xl font-light md:text-2xl'>
                    {s.name}
                    <span aria-hidden className='font-serif text-2xl transition-transform duration-500 group-hover:translate-x-2'>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Fade>
        </Block>
      )}
      <Block title='The result' pearl><Fade><p className='text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>{p.result}</p></Fade></Block>

      <section data-theme='light' className='sf sf-light paper relative' style={{ paddingBlock: 'clamp(56px,7vw,104px)' }}>
        <div className='sf-container'>
          <h2 className={h2}>Related concepts</h2>
          <ul className='mt-8 grid gap-6 md:grid-cols-2'>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/work/${r.slug}`} data-cursor='view' className='group flex h-full flex-col overflow-hidden rounded-3xl border border-royal/20 bg-pearl transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-hot'>
                  <div className={`flex aspect-[16/9] flex-col justify-between p-5 ${conceptTones[r.slug] ?? 'bg-mid text-orchid'}`}>
                    <span className='text-[11px] font-medium uppercase tracking-[0.18em] opacity-80'>Concept</span>
                    <span className='font-serif text-3xl italic leading-[0.95]'>{r.name}</span>
                  </div>
                  <div className='p-5'>
                    <p className='text-[15px] leading-snug'>{r.desc}</p>
                    <span className='mt-4 inline-block text-[11px] font-medium uppercase tracking-[0.18em]'>View concept <span aria-hidden>→</span></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-theme='dark' className='sf sf-dark relative overflow-hidden' style={{ paddingBlock: 'clamp(72px,9vw,128px)', background: 'linear-gradient(160deg, var(--ink-800), var(--color-royal))' }}>
        <div className='sf-container grid gap-8 md:grid-cols-12 md:items-center'>
          <div className='md:col-span-7'>
            <h2 className='font-display text-[clamp(2rem,4.4vw,3.75rem)] font-light leading-[1] tracking-[-0.03em]'>Want something like this <span className='font-serif italic text-hot'>for your business?</span></h2>
            <p className='mt-5 max-w-[48ch] text-[color:var(--text-on-dark-muted)]'>Tell us about your business and we will suggest a relevant next step.</p>
          </div>
          <div className='flex flex-wrap items-center gap-6 md:col-span-4 md:col-start-9'>
            <SfButton href='/contact'>Start a project</SfButton>
            <SfTextLink href='/services'>Our services</SfTextLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
