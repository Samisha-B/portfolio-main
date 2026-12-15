'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { signIn, type LoginState } from '@/app/admin/actions';

const inputCls = 'mt-2 block w-full border border-peach/30 bg-ink/40 px-4 py-3 text-base text-peach focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid';

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type='submit' disabled={pending} className='btn btn-accent disabled:opacity-60'>
      {pending ? 'Signing in...' : 'Sign in'}
      <span aria-hidden className='arr'>→</span>
    </button>
  );
}

export default function LoginForm() {
  const [state, action] = useFormState<LoginState, FormData>(signIn, { error: '' });
  return (
    <form action={action} className='mt-8 grid gap-6'>
      <div>
        <label htmlFor='email' className='block text-[11px] uppercase tracking-[0.22em] text-dusty'>Email</label>
        <input id='email' name='email' type='email' autoComplete='username' required className={inputCls} />
      </div>
      <div>
        <label htmlFor='password' className='block text-[11px] uppercase tracking-[0.22em] text-dusty'>Password</label>
        <input id='password' name='password' type='password' autoComplete='current-password' required className={inputCls} />
      </div>
      {state.error && <p role='alert' className='text-sm text-bloom'>⚠ {state.error}</p>}
      <div><Submit /></div>
    </form>
  );
}
