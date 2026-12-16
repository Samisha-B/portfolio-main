import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import ContactForm from '@/components/contact/ContactForm';
import { Fade, Words } from '@/components/Reveal';
import { brand } from '@/brand.config';
import { contactContent } from '@/lib/contactContent';
import { processClosing } from '@/lib/processContent';
import { abs, breadcrumbLd, graph, pageMetadata, siteBase } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Start a Project | Contact Sang Froid',
  description: 'Tell Sang Froid, a creative digital studio, about your project and we will suggest a relevant next step.',
  path: '/contact',
});

const ld = graph(
  { '@type': 'ContactPage', '@id': `${abs('/contact')}#webpage`, url: abs('/contact'), name: 'Contact Sang Froid', isPartOf: { '@id': `${siteBase}/#website` }, about: { '@id': `${siteBase}/#organization` } },
  breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]),
);

const muted = 'text-[color:var(--text-on-light-muted)]';
const dt = `text-[11px] font-medium uppercase tracking-[0.18em] ${muted}`;

export default function ContactPage({ searchParams }: { searchParams: { service?: string } }) {
  const social = [
    { label: 'Instagram', href: brand.instagram },
    { label: 'LinkedIn', href: brand.linkedin },
  ].filter((l) => l.href);
  return (
    <SiteShell>
      <JsonLd data={ld} />
      <section id='contact' data-theme='light' className='sf sf-light paper relative overflow-hidden pb-24 pt-40 md:pb-32 md:pt-52'>
        <div aria-hidden className='pointer-events-none absolute inset-0' style={{ backgroundImage: 'radial-gradient(45% 55% at 0% 100%, rgb(var(--c-orchid) / .5), rgb(var(--c-hot) / .10) 45%, transparent 75%)' }} />
        <div className='sf-container relative'>
          <p className='eyebrow !text-royal'>Contact</p>
          <Words as='h1' text='Tell us about your *project.*' className='emph mt-4 max-w-[14ch] font-display text-[clamp(2.5rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.03em]' />
          <Fade>
            <p className='mt-8 max-w-[62ch] text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.5]'>Send us a few details about your business and what you need. We will suggest a relevant next step.{contactContent.responseTime ? ` ${contactContent.responseTime}` : ''}</p>
          </Fade>

          <div className='mt-16 grid gap-12 md:grid-cols-12'>
            <div className='md:col-span-7 md:col-start-6 md:row-start-1'><ContactForm defaultService={searchParams.service} /></div>
            <aside className='md:col-span-4 md:row-start-1 md:self-start'>
              <dl className='border-b sf-hair-l'>
                <div className='border-t sf-hair-l py-5'>
                  <dt className={dt}>Email</dt>
                  <dd className='mt-1 text-lg'>{brand.email ? <a href={`mailto:${brand.email}`} className='link-u'>{brand.email}</a> : 'Use the form and we will reply by email.'}</dd>
                </div>
                <div className='border-t sf-hair-l py-5'>
                  <dt className={dt}>Prefer chat?</dt>
                  <dd className='mt-1 text-lg'>{processClosing.text}{social.length > 0 && <> on {social.map((l, i) => <span key={l.label}>{i > 0 && ' or '}<a href={l.href} rel='me noopener' target='_blank' className='link-u'>{l.label}</a></span>)}</>}</dd>
                </div>
                {contactContent.responseTime && (
                  <div className='border-t sf-hair-l py-5'><dt className={dt}>Response time</dt><dd className='mt-1 text-lg'>{contactContent.responseTime}</dd></div>
                )}
                <div className='border-t sf-hair-l py-5'>
                  <dt className={dt}>Studio</dt>
                  <dd className='mt-1 text-lg'>Sang Froid, a creative digital studio for brand identity, websites and business automation.</dd>
                </div>
                <div className='border-t sf-hair-l py-5'>
                  <dt className={dt}>Looking for the offer?</dt>
                  <dd className='mt-1 text-lg'><Link href='/launch-offer' className='link-u'>See the founding offer</Link></dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
