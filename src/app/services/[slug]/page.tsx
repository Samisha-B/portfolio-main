import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { Fade } from '@/components/Reveal';
import { BtnLink, TextLink } from '@/components/ui';
import { brand } from '@/brand.config';
import { SERVICES } from '@/lib/siteContent';

export function generateStaticParams() {
  return SERVICES.filter((s) => s.live).map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = SERVICES.find((x) => x.slug === params.slug);
  return s ? { title: s.name, description: s.quick || s.short, alternates: { canonical: `/services/${s.slug}` } } : {};
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = SERVICES.find((x) => x.slug === params.slug && x.live);
  if (!s) notFound();

  const base = brand.siteUrl.replace(/\/$/, '');
  const url = `${base}/services/${s.slug}`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: s.name,
        description: s.quick || s.short,
        url,
        provider: { '@id': `${base}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: base },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${base}/services` },
          { '@type': 'ListItem', position: 3, name: s.name, item: url },
        ],
      },
      ...(s.faqs.length > 0
        ? [{
            '@type': 'FAQPage',
            mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }]
        : []),
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={graph} />
      <PageHero eyebrow={`Service ${s.n}`} title={s.name} intro={s.quick} />
      <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
        <div className='grid gap-12 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
          <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.6vw]'>What is included</h2>
          <Fade className='md:col-span-7 md:col-start-6'>
            <ul>{s.deliverables.map((d) => <li key={d} className='border-t border-blush/15 py-4 text-lg text-blush/85'>{d}</li>)}</ul>
          </Fade>
        </div>
        {s.extras.length > 0 && (
          <div className='grid gap-12 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
            <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.6vw]'>{s.extrasTitle}</h2>
            <Fade className='md:col-span-7 md:col-start-6'>
              <ul>{s.extras.map((d) => <li key={d} className='border-t border-blush/15 py-4 text-lg text-blush/85'>{d}</li>)}</ul>
            </Fade>
          </div>
        )}
        <div className='grid gap-12 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
          <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.6vw]'>Who it is for</h2>
          <Fade className='md:col-span-7 md:col-start-6'>
            <p className='text-lg text-blush/85'>{s.fit}</p>
            <p className='mt-6 text-sm text-blush/55'>{s.notes}</p>
          </Fade>
        </div>
        {s.faqs.length > 0 && (
          <div className='grid gap-12 border-t border-blush/15 py-14 md:grid-cols-12 md:py-20'>
            <h2 className='font-display text-3xl font-light tracking-tightest md:col-span-4 md:text-[2.6vw]'>Common questions</h2>
            <div className='md:col-span-7 md:col-start-6'>
              {s.faqs.map((f) => (
                <details key={f.q} className='group border-t border-blush/15 py-5'>
                  <summary className='cursor-pointer list-none text-lg'>{f.q}</summary>
                  <p className='mt-3 text-blush/70'>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}
        <div className='flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-blush/15 pt-14'>
          <BtnLink href='/contact'>Start a project</BtnLink>
          <TextLink href='/work'>See related work</TextLink>
          <TextLink href='/services'>All services</TextLink>
        </div>
      </section>
    </SiteShell>
  );
}
