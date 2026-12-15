import Link from 'next/link';
import { signOut } from '@/app/admin/actions';

export default function AdminShell({ email, title, back, children }: { email: string; title: string; back?: { href: string; label: string }; children: React.ReactNode }) {
  return (
    <main className='mx-auto max-w-[1280px] px-6 py-10 md:px-10'>
      <header className='flex flex-wrap items-center justify-between gap-4 border-b border-peach/20 pb-6'>
        <div>
          <p className='text-[11px] uppercase tracking-[0.22em] text-dusty'>Sang Froid admin</p>
          <h1 className='mt-2 font-display text-3xl font-light tracking-tightest'>{title}</h1>
        </div>
        <div className='flex flex-wrap items-center gap-6 text-sm text-peach/70'>
          <nav aria-label='Admin' className='flex gap-6 text-[11px] uppercase tracking-[0.22em]'>
            <Link href='/admin' className='link-u'>Applications</Link>
            <Link href='/admin/slots' className='link-u'>Homepage slots</Link>
          </nav>
          <span>{email}</span>
          <form action={signOut}>
            <button type='submit' className='link-u text-[11px] uppercase tracking-[0.22em]'>Sign out</button>
          </form>
        </div>
      </header>
      {back && (
        <p className='mt-6'>
          <Link href={back.href} className='link-u text-[11px] uppercase tracking-[0.22em]'>{back.label}</Link>
        </p>
      )}
      <div className='mt-8'>{children}</div>
    </main>
  );
}
