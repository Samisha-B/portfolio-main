import { redirect } from 'next/navigation';
import LoginForm from '@/components/admin/LoginForm';
import { authConfigured, getAdmin } from '@/lib/supabaseAuth';

export const dynamic = 'force-dynamic';

export default async function LoginPage() {
  if (await getAdmin()) redirect('/admin');
  return (
    <main className='mx-auto max-w-md px-6 py-24'>
      <p className='text-[11px] uppercase tracking-[0.22em] text-dusty'>Sang Froid admin</p>
      <h1 className='mt-3 font-display text-4xl font-light tracking-tightest'>Sign in</h1>
      {!authConfigured() && (
        <p className='mt-6 border-l border-bloom pl-4 text-sm text-peach/80'>Admin sign-in is not configured. Set NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY and ADMIN_EMAILS in the environment, then restart.</p>
      )}
      <LoginForm />
    </main>
  );
}
