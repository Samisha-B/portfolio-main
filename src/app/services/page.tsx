import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import { Fade } from '@/components/Reveal';
import { BtnLink, TextLink } from '@/components/ui';
import { PACKAGES, SERVICES } from '@/lib/siteContent';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Brand identity and website design and development from Sang Froid, with AI and business automation in development.',
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageHero eyebrow='Services' title='Brands, websites and practical technology.' intro='Three service areas, each explained by what it includes, who it is for and how to start. AI and business automation is in development.' />
      <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
        {SERVICES.map((s) => (
          <article key={s.slug} id={s.slug} className='grid gap-10 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
            <div className='md:col-span-5'>
              <span className='font-serif text-3xl italic text-blossom'>{s.n}</span>
              <h2 className='mt-3 font-display text-4xl font-light tracking-tightest md:text-[3.4vw]'>{s.name}</h2>
              {!s.live && <p className='mt-4 inline-block border border-blush/25 px-3 py-1 text-[10px] uppercase tracking-[0.22em]'>In development</p>}
            </div>
            <Fade className='md:col-span-6 md:col-start-7'>
              <p className='text-lg text-blush/80'>{s.short}</p>
              <ul className='mt-8 text-sm text-blush/75'>
                {s.deliverables.map((d) => <li key={d} className='border-t border-blush/15 py-2.5'>{d}</li>)}
              </ul>
              {s.notes && <p className='mt-6 text-sm text-blush/55'>{s.notes}</p>}
              <div className='mt-8'>{s.live ? <BtnLink href={`/services/${s.slug}`}>Explore {s.name.toLowerCase()}</BtnLink> : null}</div>
            </Fade>
          </article>
        ))}
      </section>
      <section data-theme='dark' className='bg-aubergine px-6 py-24 text-blush md:px-16 md:py-40'>
        <p className='eyebrow'>Starting frameworks</p>
        <h2 className='mt-6 max-w-2xl font-display text-4xl font-light tracking-tightest md:text-[3.4vw]'>Packages are starting points, not one-size-fits-all promises.</h2>
        <p className='mt-6 max-w-xl text-blush/65'>Scope depends on pages, content readiness, integrations and third-party fees, so we do not publish fixed prices.</p>
        <ul className='mt-14 grid gap-px bg-blush/15 md:grid-cols-2'>
          {PACKAGES.map((p) => (
            <li key={p.name} className='bg-aubergine p-7 md:p-10'>
              <h3 className='font-display text-2xl font-light tracking-tightest'>{p.name}</h3>
              <p className='mt-2 text-sm text-blossom'>{p.fit}</p>
              <p className='mt-4 text-sm text-blush/70'>{p.incl}</p>
            </li>
          ))}
        </ul>
        <div className='mt-14 flex flex-wrap items-center gap-x-8 gap-y-4'>
          <BtnLink href='/contact'>Start a project</BtnLink>
          <TextLink href='/work'>View our work</TextLink>
        </div>
      </section>
    </SiteShell>
  );
}
