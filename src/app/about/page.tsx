import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { Fade, Words } from '@/components/Reveal';
import { SfButton, SfTextLink } from '@/components/sf/Button';
import { brand } from '@/brand.config';
import { ABOUT, PROJECTS } from '@/lib/siteContent';
import { approach } from '@/lib/homeContent';
import { abs, breadcrumbLd, graph, pageMetadata, siteBase } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Sang Froid | Creative Digital Studio',
  description: 'Sang Froid is a creative digital studio that brings design, development and automation together. Meet the studio and see how we work.',
  path: '/about',
});

const ld = graph(
  { '@type': 'AboutPage', '@id': `${abs('/about')}#webpage`, url: abs('/about'), name: 'About Sang Froid', description: ABOUT.intro, isPartOf: { '@id': `${siteBase}/#website` }, about: { '@id': `${siteBase}/#organization` } },
  breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]),
);

const muted = 'text-[color:var(--text-on-light-muted)]';
const h2 = 'font-display text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.05] tracking-[-0.02em]';

function Block({ title, children, pearl = false }: { title: string; children: React.ReactNode; pearl?: boolean }) {
  return (
    <section data-theme='light' className='sf sf-light paper relative' style={{ paddingBlock: 'clamp(72px,9vw,128px)', background: pearl ? 'var(--color-pearl)' : undefined }}>
      <div className='sf-container grid gap-10 md:grid-cols-12'>
        <h2 className={`${h2} md:col-span-4`}>{title}</h2>
        <div className='md:col-span-7 md:col-start-6'>{children}</div>
      </div>
    </section>
  );
}

// Static echo of the homepage tunnel: concept cards at different depths, softly blurred the further away they sit.
const echo = [
  { x: -34, y: -18, z: -420, r: 8, tone: 'bg-mid text-orchid' },
  { x: 30, y: 14, z: -320, r: -8, tone: 'bg-orchid text-deep' },
  { x: -26, y: 22, z: -200, r: 6, tone: 'bg-champagne text-mid' },
  { x: 24, y: -22, z: -120, r: -6, tone: 'bg-deep text-peach ring-1 ring-inset ring-hot/60' },
  { x: -8, y: 4, z: 0, r: 0, tone: 'bg-hot text-ink' },
];

export default function AboutPage() {
  const email = brand.email;
  const links = [
    { label: 'Instagram', href: brand.instagram },
    { label: 'LinkedIn', href: brand.linkedin },
  ].filter((l) => l.href);
  return (
    <SiteShell>
      <JsonLd data={ld} />

      {/* Hero: the studio in one plain sentence */}
      <section data-theme='light' className='sf sf-light paper relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-52'>
        <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 0% 100%, rgb(var(--c-orchid) / .5), rgb(var(--c-hot) / .10) 45%, transparent 75%)' }} />
        <div className='sf-container relative'>
          <p className='eyebrow !text-royal'>About us</p>
          <Words as='h1' text='Creative minds. *Technical thinking.*' className='emph mt-4 max-w-[14ch] font-display text-[clamp(2.5rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.03em]' />
          <Fade>
            <p className='mt-8 max-w-[62ch] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>{ABOUT.intro}</p>
            <div className='mt-10 flex flex-wrap items-center gap-4'>
              <SfButton href='/contact'>Start a project</SfButton>
              <SfTextLink href='/work'>View our work</SfTextLink>
            </div>
          </Fade>
        </div>
      </section>

      <Block title='Why we exist' pearl>
        <Fade className='space-y-6 text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>
          {ABOUT.story.map((p) => <p key={p}>{p}</p>)}
        </Fade>
      </Block>

      <Block title='How we work'>
        <ul className='border-b sf-hair-l'>
          {ABOUT.principles.map((p, i) => (
            <li key={p.t} className='grid grid-cols-[2.5rem_1fr] gap-4 border-t sf-hair-l py-6'>
              <span className='font-serif text-xl italic text-pinktext'>0{i + 1}</span>
              <Fade>
                <h3 className='font-display text-xl font-light md:text-2xl'>{p.t}</h3>
                <p className={`mt-1 max-w-[56ch] ${muted}`}>{p.d}</p>
              </Fade>
            </li>
          ))}
        </ul>
      </Block>

      {/* Tunnel-style visual echo */}
      <section data-theme='dark' className='sf sf-dark relative overflow-hidden' style={{ background: 'linear-gradient(160deg, var(--ink-800), var(--purple-700) 60%, var(--color-royal))', paddingBlock: 'clamp(72px,9vw,128px)' }}>
        <div className='sf-container grid items-center gap-10 md:grid-cols-12'>
          <div className='md:col-span-5'>
            <p className='eyebrow'>Selected work</p>
            <h2 className={`${h2} mt-4`}>Design and technology, <span className='font-serif italic text-hot'>side by side.</span></h2>
            <p className='mt-5 max-w-[44ch] text-[color:var(--text-on-dark-muted)]'>Our concept projects show how the creative and technical sides of the studio work together. They are concepts, not client work.</p>
            <div className='mt-8'><SfButton href='/work'>Step inside the work</SfButton></div>
          </div>
          <div aria-hidden className='relative h-[320px] md:col-span-7 md:h-[420px]' style={{ perspective: 900 }}>
            {echo.map((c, i) => (
              <div key={i} className={`absolute left-1/2 top-1/2 flex aspect-[4/5] w-[34%] flex-col justify-between p-4 ${c.tone}`} style={{ transform: `translate(-50%,-50%) translate3d(${c.x}%, ${c.y}%, ${c.z}px) rotateY(${c.r}deg)`, filter: c.z < -100 ? `blur(${Math.abs(c.z) / 140}px)` : 'none', opacity: c.z < -300 ? 0.6 : 1 }}>
                <span className='text-[11px] font-medium uppercase tracking-[0.18em] opacity-80'>Concept</span>
                <span className='font-serif text-xl italic leading-none md:text-2xl'>{PROJECTS[i % PROJECTS.length].name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Block title='Working with us' pearl>
        <ol className='border-b sf-hair-l'>
          {approach.steps.map((s) => (
            <li key={s.n} className='flex gap-6 border-t sf-hair-l py-5'>
              <span className='font-serif text-xl italic text-pinktext'>{s.n}</span>
              <span><span className='font-display text-lg'>{s.t}.</span> <span className={muted}>{s.d}</span></span>
            </li>
          ))}
        </ol>
      </Block>

      {/* The two creative minds. Replace the placeholders with real names, photos and short bios before launch. */}
      <Block title='The people'>
        <div className='grid gap-6 sm:grid-cols-2'>
          {ABOUT.people.map((p, i) => (
            <figure key={p.role} className='relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl border border-royal/20 p-5' style={{ background: i === 0 ? 'linear-gradient(135deg, var(--color-royal), var(--color-hot))' : 'linear-gradient(160deg, var(--ink-900), var(--purple-700))' }}>
              {i === 1 && <div aria-hidden className='sf-blueprint absolute inset-0 opacity-60' />}
              <figcaption className='relative text-peach'>
                <p className='text-[11px] font-medium uppercase tracking-[0.18em]'>{p.role}</p>
                <p className='mt-1 text-[13px] text-peach/80'>{p.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Block>

      {/* Studio details: plain text for people and AI assistants; keep identical to the Organization schema. */}
      <Block title='Studio details' pearl>
        <dl className='border-b sf-hair-l text-[clamp(1rem,1.2vw,1.125rem)]'>
          <div className='grid gap-1 border-t sf-hair-l py-4 sm:grid-cols-[10rem_1fr]'><dt className={`text-[11px] font-medium uppercase tracking-[0.18em] ${muted}`}>Studio</dt><dd>Sang Froid, a creative digital studio</dd></div>
          <div className='grid gap-1 border-t sf-hair-l py-4 sm:grid-cols-[10rem_1fr]'><dt className={`text-[11px] font-medium uppercase tracking-[0.18em] ${muted}`}>What we do</dt><dd>Brand identity, website design and development, AI and business automation, and performance and growth (Meta Ads, conversion optimisation and SEO)</dd></div>
          <div className='grid gap-1 border-t sf-hair-l py-4 sm:grid-cols-[10rem_1fr]'>
            <dt className={`text-[11px] font-medium uppercase tracking-[0.18em] ${muted}`}>Contact</dt>
            <dd className='space-x-4'>
              {email && <a className='link-u' href={`mailto:${email}`}>{email}</a>}
              <Link className='link-u' href='/contact'>Contact form</Link>
              {links.map((l) => <a key={l.label} className='link-u' href={l.href} rel='me noopener' target='_blank'>{l.label}</a>)}
            </dd>
          </div>
        </dl>
        <div className='mt-10 flex flex-wrap items-center gap-6'>
          <SfButton href='/contact'>Start a project</SfButton>
          <SfTextLink href='/services'>Our services</SfTextLink>
        </div>
      </Block>
    </SiteShell>
  );
}
