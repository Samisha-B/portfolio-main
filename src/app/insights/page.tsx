import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { Fade } from '@/components/Reveal';
import { TextLink } from '@/components/ui';
import { INSIGHT_TOPICS } from '@/lib/siteContent';
import { breadcrumbLd, graph, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Branding, Website & Booking Guides | Sang Froid',
  description: 'Practical articles for service businesses on brand identity, websites and online booking. First guides coming soon.',
  path: '/insights',
});

const ld = graph(breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }]));

export default function InsightsPage() {
  return (
    <SiteShell>
      <JsonLd data={ld} />
      <PageHero eyebrow='Insights' title='Practical reading, coming soon.' intro='We will publish useful articles that answer the questions businesses actually ask. The topics below are placeholders until the first pieces are ready.' />
      <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
        <ul className='border-b border-blush/15'>
          {INSIGHT_TOPICS.map((t) => (
            <li key={t.title} className='border-t border-blush/15'>
              <Fade>
                <div className='grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-10 md:py-10'>
                  <p className='text-[10px] uppercase tracking-[0.22em] text-blush/55 md:col-span-3'>{t.topic}</p>
                  <p className='font-display text-2xl font-light leading-tight tracking-tightest md:col-span-7 md:text-3xl'>{t.title}</p>
                  <p className='text-[10px] uppercase tracking-[0.22em] text-blush/45 md:col-span-2 md:text-right'>Coming soon</p>
                </div>
              </Fade>
            </li>
          ))}
        </ul>
        <div className='mt-12'><TextLink href='/contact'>Have a question we should answer? Get in touch</TextLink></div>
      </section>
    </SiteShell>
  );
}
