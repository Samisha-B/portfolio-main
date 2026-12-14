'use client';
import { useState } from 'react';
import Link from 'next/link';
import { PROJECTS, PROJECT_NOTE } from '@/lib/siteContent';

const FILTERS = ['All', 'Branding', 'Websites', 'E-commerce', 'Automation'];

export default function WorkIndex() {
  const [f, setF] = useState('All');
  const list = PROJECTS.filter((p) => f === 'All' || p.tags.includes(f));
  return (
    <section data-theme='dark' className='bg-plum px-6 pb-32 text-blush md:px-16 md:pb-48'>
      <p className='max-w-xl text-sm text-blush/60'>{PROJECT_NOTE}</p>
      <div role='group' aria-label='Filter projects' className='mt-10 flex flex-wrap gap-x-8 gap-y-3'>
        {FILTERS.map((x) => (
          <button key={x} onClick={() => setF(x)} aria-pressed={f === x} className={`border-b pb-1 text-[11px] uppercase tracking-[0.22em] transition-colors ${f === x ? 'border-blossom text-blossom' : 'border-transparent text-blush/60 hover:text-blush'}`}>{x}</button>
        ))}
      </div>
      <ul className='mt-12 border-b border-blush/15'>
        {list.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className='group grid gap-3 border-t border-blush/15 py-8 md:grid-cols-12 md:items-baseline md:gap-10 md:py-10'>
              <span className='font-serif text-lg italic text-blossom md:col-span-1'>{String(i + 1).padStart(2, '0')}</span>
              <h2 className='font-display text-3xl font-light tracking-tightest transition-transform duration-700 group-hover:translate-x-3 md:col-span-5 md:text-[3vw]'>{p.name}</h2>
              <p className='text-sm text-blush/65 md:col-span-4'>{p.desc}</p>
              <p className='text-[10px] uppercase tracking-[0.22em] text-blush/55 md:col-span-2 md:text-right'>{p.industry}<br />{p.label}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
