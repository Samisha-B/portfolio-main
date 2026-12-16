import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { Fade } from '@/components/Reveal';
import { BtnLink, TextLink } from '@/components/ui';
import { PROJECTS, PROJECT_NOTE, SERVICES } from '@/lib/siteContent';
import { relatedTags } from '@/lib/serviceExtras';
import { breadcrumbLd, conceptWorkLd, graph, pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = PROJECTS.find((x) => x.slug === params.slug);
  return p ? pageMetadata({ title: `${p.name} (Concept Project) | Sang Froid`, description: `${p.desc} A self-initiated concept, not client work.`, path: `/work/${p.slug}` }) : {};
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = PROJECTS.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const related = PROJECTS.filter((x) => x.slug !== p.slug).slice(0, 2);
  // Every concept links to the service(s) it demonstrates.
  const services = SERVICES.filter((s) => (relatedTags[s.slug] ?? []).some((t) => p.tags.includes(t)));
  const path = `/work/${p.slug}`;
  const ld = graph(
    conceptWorkLd({ name: p.name, description: p.desc, path, about: services.map((s) => s.name) }),
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }, { name: p.name, path }]),
  );
  const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className='grid gap-8 border-t border-blush/15 py-12 md:grid-cols-12 md:py-16'>
      <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.4vw]'>{title}</h2>
      <Fade className='md:col-span-7 md:col-start-6'>{children}</Fade>
    </div>
  );
  return (
    <SiteShell>
      <JsonLd data={ld} />
      <PageHero eyebrow={`${p.label} / ${p.industry}`} title={p.name} intro={p.desc} />
      <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
        <p className='mb-10 max-w-xl text-sm text-blush/55'>{PROJECT_NOTE}</p>
        <Row title='Overview'><p className='text-lg text-blush/85'>{p.services}</p></Row>
        <Row title='The challenge'><p className='text-lg text-blush/85'>{p.challenge}</p></Row>
        <Row title='The approach'><p className='text-lg text-blush/85'>{p.approach}</p></Row>
        <Row title='What we delivered'><ul>{p.delivered.map((d) => <li key={d} className='border-t border-blush/15 py-3 text-lg text-blush/85'>{d}</li>)}</ul></Row>
        <Row title='The result'><p className='text-lg text-blush/85'>{p.result}</p></Row>
        {services.length > 0 && (
          <Row title='Services demonstrated'>
            <div className='flex flex-col gap-3'>{services.map((s) => <TextLink key={s.slug} href={`/services/${s.slug}`}>{s.name}</TextLink>)}</div>
          </Row>
        )}
        <div className='grid gap-8 border-t border-blush/15 py-12 md:grid-cols-12 md:py-16'>
          <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.4vw]'>Related work</h2>
          <div className='flex flex-col gap-3 md:col-span-7 md:col-start-6'>
            {related.map((r) => <TextLink key={r.slug} href={`/work/${r.slug}`}>{r.name}</TextLink>)}
          </div>
        </div>
        <div className='flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-blush/15 pt-12'>
          <BtnLink href='/contact'>Discuss a similar project</BtnLink>
          <TextLink href='/work'>All work</TextLink>
        </div>
      </section>
    </SiteShell>
  );
}
