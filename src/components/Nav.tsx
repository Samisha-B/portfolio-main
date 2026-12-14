'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { brand } from '@/brand.config';
import { NAV } from '@/lib/siteContent';

const menu = [{ label: 'Home', href: '/' }, ...NAV];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > last + 4 && y > 240) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
      const stack = document.elementsFromPoint(window.innerWidth / 2, 40);
      for (const e of stack) {
        const t = e.closest('[data-theme]') as HTMLElement | null;
        if (t) {
          setTheme(t.dataset.theme === 'light' ? 'light' : 'dark');
          break;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const dark = theme === 'dark' || open;
  const bg = scrolled && !open ? (theme === 'dark' ? 'bg-ink/90 py-4 backdrop-blur-sm' : 'bg-ivory/90 py-4 backdrop-blur-sm') : 'py-7';
  const hover = dark ? 'hover:text-butter' : 'hover:text-rich';
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,padding,color] duration-700 ease-[cubic-bezier(.76,0,.24,1)] ${hidden && !open ? '-translate-y-full' : 'translate-y-0'} ${bg} ${dark ? 'text-ivory' : 'text-ink'}`}
      >
        <nav aria-label='Main' className='flex items-center justify-between px-6 md:px-16'>
          <Link href='/' className={`text-sm font-medium uppercase tracking-[0.32em] transition-colors duration-500 ${hover}`}>{brand.name}</Link>
          <ul className='hidden gap-12 md:flex'>
            {NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`group relative text-[11px] uppercase tracking-[0.25em] transition-colors duration-500 ${hover}`} aria-current={isActive(l.href) ? 'page' : undefined}>
                  {l.label}
                  <span className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-current transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] ${isActive(l.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </Link>
              </li>
            ))}
          </ul>
          <div className='flex items-center gap-4'>
            <Link href='/contact' className={`btn !px-5 !py-3 ${dark ? 'btn-dark' : 'btn-light'} hidden md:inline-flex`}>
              Start a project <span aria-hidden className='arr'>→</span>
            </Link>
            <button className={`text-[11px] uppercase tracking-[0.25em] transition-colors duration-500 md:hidden ${hover}`} aria-expanded={open} aria-controls='mobile-menu' onClick={() => setOpen(!open)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id='mobile-menu'
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className='fixed inset-0 z-40 flex flex-col justify-center bg-ink px-6 text-ivory'
          >
            <ul>
              {menu.map((l, i) => (
                <motion.li key={l.href} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className='border-b border-ivory/10'>
                  <Link href={l.href} onClick={() => setOpen(false)} className='flex items-baseline gap-4 py-4 font-display text-5xl font-light tracking-tightest transition-colors duration-500 hover:text-butter'>
                    <span className='font-serif text-lg italic text-butter'>0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href='/contact' onClick={() => setOpen(false)} className='btn btn-dark mt-10 w-fit'>Start a project <span aria-hidden className='arr'>→</span></Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
