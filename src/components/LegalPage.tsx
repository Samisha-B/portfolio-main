import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import { brand } from '@/brand.config';
import { LEGAL_DRAFT, LEGAL_UPDATED, type LegalSection } from '@/lib/legalContent';

type Props = { eyebrow: string; title: string; intro: string; sections: LegalSection[] };

export default function LegalPage({ eyebrow, title, intro, sections }: Props) {
  return (
    <SiteShell>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />
      <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
        <div className='border-t border-blush/15 py-8'>
          <p className='text-[11px] uppercase tracking-[0.22em] text-blush/60'>Last updated: {LEGAL_UPDATED}</p>
          {LEGAL_DRAFT && <p className='mt-3 max-w-xl border-l border-blossom pl-4 text-sm text-blush/70'>This page is a working draft and is being reviewed before launch.</p>}
        </div>
        {sections.map((s) => (
          <div key={s.h} className='grid gap-6 border-t border-blush/15 py-10 md:grid-cols-12 md:gap-12 md:py-14'>
            <h2 className='font-display text-2xl font-light tracking-tightest md:col-span-4 md:text-[2vw]'>{s.h}</h2>
            <div className='space-y-4 text-lg text-blush/80 md:col-span-7 md:col-start-6'>
              {s.p.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
        ))}
        <div className='border-t border-blush/15 pt-10 text-blush/80'>
          <p>
            Questions? {brand.email ? <a className='link-u' href={`mailto:${brand.email}`}>{brand.email}</a> : <Link className='link-u' href='/contact'>Contact us</Link>}
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
