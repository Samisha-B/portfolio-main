'use client';
import { useState } from 'react';
import Link from 'next/link';
import { PROJECTS, PROJECT_NOTE } from '@/lib/siteContent';

// Filterable grid of the six concepts, on the bright palette. Filters follow the brief: Branding, Websites, Automation.
// Each card links to its concept page. Every card is labelled as a concept (never presented as client work).
const FILTERS = ['All', 'Branding', 'Websites', 'Automation'];

const tones: Record<string, string> = {
  'bloom-studio': 'bg-mid text-orchid',
  'fresh-nest': 'bg-orchid text-deep',
  'haven-estates': 'bg-deep text-peach ring-1 ring-inset ring-hot/70',
  'maison-atelier': 'bg-champagne text-mid',
  'her-name-here': 'bg-ink text-hot',
  launchpad: 'bg-pearl text-mid ring-1 ring-inset ring-royal',
};

export default function WorkIndex() {
  const [f, setF] = useState('All');
  const list = PROJECTS.filter((p) => f === 'All' || p.tags.includes(f));
  return (
    <section data-theme='light' aria-labelledby='wi-h' className='sf sf-light paper relative' style={{ paddingBlock: 'clamp(72px,9vw,128px)' }}>
      <div className='sf-container'>
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <div>
            <h2 id='wi-h' className='font-display text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.05] tracking-[-0.02em]'>All concepts</h2>
            <p className='mt-3 max-w-[56ch] text-[14px] text-[color:var(--text-on-light-muted)]'>{PROJECT_NOTE}</p>
          </div>
          <div role='group' aria-label='Filter concepts' className='flex flex-wrap gap-2'>
            {FILTERS.map((x) => (
              <button
                key={x}
                type='button'
                onClick={() => setF(x)}
                aria-pressed={f === x}
                className={`min-h-[44px] rounded-full border px-5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${f === x ? 'border-royal bg-royal text-peach' : 'border-royal/30 text-ink hover:border-royal'}`}
              >
                {x}
              </button>
            ))}
          </div>
        </div>

        <p className='sr-only' role='status' aria-live='polite'>{list.length} concept{list.length === 1 ? '' : 's'} shown</p>

        <ul className='mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} data-cursor='view' className='group flex h-full flex-col overflow-hidden rounded-3xl border border-royal/20 bg-pearl transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-hot'>
                <div className={`flex aspect-[4/3] flex-col justify-between p-5 ${tones[p.slug] ?? 'bg-mid text-orchid'}`}>
                  <span className='text-[11px] font-medium uppercase tracking-[0.18em] opacity-80'>Concept</span>
                  <span className='font-serif text-3xl italic leading-[0.95] md:text-4xl'>{p.name}</span>
                </div>
                <div className='flex flex-1 flex-col p-5'>
                  <p className='text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--text-on-light-muted)]'>{p.industry}</p>
                  <p className='mt-3 text-[15px] leading-snug'>{p.desc}</p>
                  <p className='mt-4 text-[13px] text-[color:var(--text-on-light-muted)]'>{p.services}</p>
                  <span className='mt-auto pt-5 text-[11px] font-medium uppercase tracking-[0.18em]'>View concept <span aria-hidden className='inline-block transition-transform duration-500 group-hover:translate-x-2'>→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
