import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { Fade, Words } from '@/components/Reveal';
import { SfButton, SfTextLink } from '@/components/sf/Button';
import { PACKAGES, SERVICES } from '@/lib/siteContent';
import { breadcrumbLd, graph, itemListLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Brand, Web, Automation & Growth Services | Sang Froid',
  description: 'Four services that help small businesses look credible, get found and run smoothly. See what is included.',
  path: '/services',
});

const ld = graph(
  itemListLd(SERVICES.map((s) => ({ name: s.name, description: s.short, path: `/services/${s.slug}` }))),
  breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
);

const muted = 'text-[color:var(--text-on-light-muted)]';

export default function ServicesPage() {
  return (
    <SiteShell>
      <JsonLd data={ld} />
      <section data-theme='light' className='sf sf-light paper relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-52'>
        <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 0% 100%, rgb(var(--c-orchid) / .5), rgb(var(--c-hot) / .10) 45%, transparent 75%)' }} />
        <div className='sf-container relative'>
          <p className='eyebrow !text-royal'>Services</p>
          <Words as='h1' text='Brands, websites and *practical technology.*' className='emph mt-4 max-w-[16ch] font-display text-[clamp(2.5rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.03em]' />
          <Fade>
            <p className='mt-8 max-w-[62ch] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>Sang Froid is a creative digital studio. We offer brand identity, website design and development, AI and business automation, and performance and growth work covering Meta Ads, conversion optimisation and search visibility. Each service below explains what it includes, who it is for and how to start.</p>
          </Fade>
        </div>
      </section>

      <section data-theme='light' className='sf sf-light paper relative' style={{ background: 'var(--color-pearl)', paddingBlock: 'clamp(48px,6vw,96px)' }}>
        <div className='sf-container'>
          {SERVICES.map((s) => (
            <article key={s.slug} id={s.slug} className='grid gap-10 border-t sf-hair-l py-12 md:grid-cols-12 md:py-16'>
              <div className='md:col-span-5'>
                <span className='font-serif text-3xl italic text-pinktext'>{s.n}</span>
                <h2 className='mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-[1] tracking-[-0.02em]'>{s.name}</h2>
                {!s.live && <p className='sf-chip mt-4 inline-block'>Coming soon · In development</p>}
              </div>
              <Fade className='md:col-span-6 md:col-start-7'>
                <p className='text-lg leading-snug'>{s.short}</p>
                <ul className='mt-8 border-b sf-hair-l text-[15px]'>
                  {s.deliverables.map((d) => <li key={d} className='border-t sf-hair-l py-3'>{d}</li>)}
                </ul>
                {s.notes && <p className={`mt-6 text-sm ${muted}`}>{s.notes}</p>}
                <div className='mt-8'>
                  {s.live ? <SfButton href={`/services/${s.slug}`}>Explore {s.name.toLowerCase()}</SfButton> : <SfTextLink href={`/services/${s.slug}`}>Read more</SfTextLink>}
                </div>
              </Fade>
            </article>
          ))}
        </div>
      </section>

      <section data-theme='light' className='sf sf-light paper relative' style={{ paddingBlock: 'clamp(72px,9vw,128px)' }}>
        <div className='sf-container'>
          <p className='eyebrow !text-royal'>Starting frameworks</p>
          <h2 className='mt-4 max-w-[22ch] font-display text-[clamp(1.75rem,3.4vw,3rem)] font-light leading-[1.05] tracking-[-0.02em]'>Packages are starting points, not one-size-fits-all promises.</h2>
          <p className={`mt-5 max-w-[56ch] ${muted}`}>Scope depends on pages, content readiness, integrations and third-party fees, so we do not publish fixed prices.</p>
          <ul className='mt-12 grid gap-6 md:grid-cols-2'>
            {PACKAGES.map((p) => (
              <li key={p.name} className='rounded-3xl border border-royal/20 bg-pearl p-7 md:p-9'>
                <h3 className='font-display text-2xl font-light tracking-[-0.01em]'>{p.name}</h3>
                <p className='mt-2 text-sm font-medium text-pinktext'>{p.fit}</p>
                <p className={`mt-4 text-[15px] ${muted}`}>{p.incl}</p>
              </li>
            ))}
          </ul>
          <div className='mt-12 flex flex-wrap items-center gap-6'>
            <SfButton href='/contact'>Start a project</SfButton>
            <SfTextLink href='/work'>View our work</SfTextLink>
            <Link href='/launch-offer' className='link-u text-[11px] font-medium uppercase tracking-[0.18em]'>Founding offer</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
