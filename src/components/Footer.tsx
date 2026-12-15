import Link from 'next/link';
import { brand } from '@/brand.config';
import { NAV, SERVICES } from '@/lib/siteContent';
import { Fade } from './Reveal';
import Wordmark from './Wordmark';

const linkCls = 'transition-colors duration-500 hover:text-blossom';

export default function Footer() {
  const hello = brand.email ? `mailto:${brand.email}` : '/contact';
  const words = brand.name.split(' ');
  const top = words[0];
  const bottom = words.slice(1).join(' ').toLowerCase().replace(/^./, (c) => c.toUpperCase());
  return (
    <footer data-theme='dark' className='grain grad-plum relative isolate overflow-hidden bg-ink px-6 pt-28 text-blush md:px-16 md:pt-40'>
      <div aria-hidden className='pointer-events-none absolute inset-0 -z-10' style={{ backgroundImage: 'radial-gradient(50% 60% at 85% 100%, rgba(113,53,163,0.28), transparent 70%), radial-gradient(45% 55% at 0% 0%, rgba(33,16,32,0.7), transparent 70%)' }} />
      <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orchid/60 to-transparent' />
      <Fade>
        <p className='eyebrow'>Let&apos;s talk</p>
        <a href={hello} className='link-u mt-6 inline-block font-display text-[10vw] font-light leading-[1] tracking-tightest md:text-[6vw]'>
          {brand.email || 'Start a project'} <span aria-hidden className='font-serif italic'>↗</span>
        </a>
      </Fade>

      <div className='mt-24 grid gap-12 border-t border-blush/15 pt-10 text-sm md:grid-cols-4'>
        <div>
          <p className='eyebrow mb-4'>Navigate</p>
          <ul className='space-y-2'>
            <li><Link href='/' className={linkCls}>Home</Link></li>
            {NAV.map((l) => <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>)}
            <li><Link href='/insights' className={linkCls}>Insights</Link></li>
          </ul>
        </div>
        <div>
          <p className='eyebrow mb-4'>Services</p>
          <ul className='space-y-2'>
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={s.live ? `/services/${s.slug}` : '/services#ai-automation'} className={linkCls}>
                  {s.name}{s.live ? '' : ' (in development)'}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className='eyebrow mb-4'>Contact</p>
          <ul className='space-y-2'>
            {brand.email && <li><a href={`mailto:${brand.email}`} className={linkCls}>{brand.email}</a></li>}
            <li><Link href='/contact' className={linkCls}>Start a project</Link></li>
          </ul>
          <p className='mt-6 max-w-xs text-blush/60'>{brand.positioning}</p>
        </div>
        <div>
          <p className='eyebrow mb-4'>Follow</p>
          <ul className='space-y-2'>
            {brand.instagram && <li><a href={brand.instagram} target='_blank' rel='noopener noreferrer' className={linkCls}>Instagram</a></li>}
            {brand.linkedin && <li><a href={brand.linkedin} target='_blank' rel='noopener noreferrer' className={linkCls}>LinkedIn</a></li>}
            {!brand.instagram && !brand.linkedin && <li className='text-blush/50'>Social links coming soon</li>}
            <li><a href='#top' className={linkCls}>Back to top ↑</a></li>
          </ul>
        </div>
      </div>

      <div className='mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs text-blush/45'>
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <ul className='flex gap-6'>
          <li><Link href='/privacy' className={linkCls}>Privacy</Link></li>
          <li><Link href='/terms' className={linkCls}>Terms</Link></li>
        </ul>
      </div>
      <div className='-mb-[3vw] mt-6'>
        <Wordmark top={top} bottom={bottom} />
      </div>
    </footer>
  );
}
