import Link from 'next/link';
import type { ReactNode } from 'react';

export function BtnLink({ href, tone = 'dark', children, className = '' }: { href: string; tone?: 'dark' | 'light' | 'accent' | 'ink'; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`btn btn-${tone} ${className}`}>
      {children}
      <span aria-hidden className='arr'>→</span>
    </Link>
  );
}

export function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-u text-[11px] uppercase tracking-[0.22em] ${className}`}>
      {children}
    </Link>
  );
}
