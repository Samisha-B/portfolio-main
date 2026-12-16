'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { brand } from '@/brand.config';
import { NAV } from '@/lib/siteContent';

const menu = [{ label: 'Home', href: '/' }, ...NAV];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [shrunk, setShrunk] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);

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
      setShrunk(y > 80); // nav height 80px -> 64px
      if (y > last + 4 && y > 240) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      // Sample just below the offer strip + nav so the light/dark flip reads the section under the bar.
      const stack = document.elementsFromPoint(window.innerWidth / 2, 60);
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

  // Magnetic pull (up to 8px) on the Start a project pill, fine pointers only.
  useEffect(() => {
    const el = cta.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const xt = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yt = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
    const cl = (v: number) => Math.max(-8, Math.min(8, v));
    const mv = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xt(cl((e.clientX - (r.left + r.width / 2)) * 0.25));
      yt(cl((e.clientY - (r.top + r.height / 2)) * 0.3));
    };
    const lv = () => { xt(0); yt(0); };
    el.addEventListener('pointermove', mv);
    el.addEventListener('pointerleave', lv);
    return () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); };
  }, []);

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
  const surface = scrolled && !open
    ? theme === 'dark'
      ? 'border-b border-white/[0.08] bg-[rgba(20,8,31,.72)] backdrop-blur-[16px]'
      : 'border-b border-[rgba(26,13,38,.1)] bg-[rgba(253,241,238,.82)] backdrop-blur-[16px]'
    : 'border-b border-transparent';
  const hover = dark ? 'hover:text-hot' : 'hover:text-violet';
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      {/* top sits below the offer strip: --strip-h is 40px while the strip is visible and 0px once it slides away */}
      <header
        style={{ top: 'var(--strip-h, 40px)' }}
        className={`fixed inset-x-0 z-50 transition-[top,transform,background-color,border-color,color] duration-[400ms] ease-[cubic-bezier(.76,0,.24,1)] ${hidden && !open ? '-translate-y-[calc(100%+40px)]' : 'translate-y-0'} ${surface} ${dark ? 'text-peach' : 'text-[#1a0d26]'}`}
      >
        <nav aria-label='Main' className={`flex items-center justify-between px-6 transition-[height] duration-300 md:px-16 ${shrunk ? 'h-16' : 'h-20'}`}>
          <Link href='/' className={`text-[13px] font-medium uppercase tracking-[0.3em] transition-colors duration-[400ms] ${hover}`}>{brand.name}</Link>
          <ul className='hidden gap-12 md:flex'>
            {NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`group relative text-[11px] uppercase tracking-[0.18em] transition-colors duration-[400ms] ${hover}`} aria-current={isActive(l.href) ? 'page' : undefined}>
                  {l.label}
                  <span className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-current transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] ${isActive(l.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </Link>
              </li>
            ))}
          </ul>
          <div className='flex items-center gap-4'>
            <Link ref={cta} href='/contact' className='btn btn-accent !px-6 !py-3 hidden md:inline-flex'>
              Start a project <span aria-hidden className='arr'>→</span>
            </Link>
            <button className={`min-h-[44px] text-[11px] uppercase tracking-[0.18em] transition-colors duration-[400ms] md:hidden ${hover}`} aria-expanded={open} aria-controls='mobile-menu' onClick={() => setOpen(!open)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>
        <span aria-hidden className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors duration-[400ms] ${dark ? 'bg-transparent' : 'bg-royal'}`}>
          <span ref={bar} className='block h-full origin-left scale-x-0 bg-hot' />
        </span>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id='mobile-menu'
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className='grad-plum fixed inset-0 z-40 flex flex-col justify-center bg-ink px-6 text-peach'
          >
            <ul>
              {menu.map((l, i) => (
                <motion.li key={l.href} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className='border-b border-peach/10'>
                  <Link href={l.href} onClick={() => setOpen(false)} className='flex items-baseline gap-4 py-4 font-display text-5xl font-light tracking-tightest transition-colors duration-500 hover:text-hot'>
                    <span className='font-serif text-lg italic text-hot'>0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href='/contact' onClick={() => setOpen(false)} className='btn btn-accent mt-10 w-fit'>Start a project <span aria-hidden className='arr'>→</span></Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
