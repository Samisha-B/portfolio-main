'use client';
import { useState } from 'react';

type State = 'idle' | 'sending' | 'done' | 'error';

// Waitlist for the forthcoming automation service. Posts to the existing /api/enquiry route, so it works once email delivery is configured.
export default function WaitlistForm() {
  const [state, setState] = useState<State>('idle');
  const [msg, setMsg] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    const email = String(f.get('email') || '').trim();
    const business = String(f.get('business') || '').trim();
    const website = String(f.get('website') || '');
    const next: { name?: string; email?: string } = {};
    if (!name) next.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Please enter a valid email address.';
    setErrors(next);
    if (next.name || next.email) return;
    setState('sending');
    try {
      const r = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, business, website, service: 'AI & Business Automation (waitlist)', message: 'Please add me to the waitlist for AI and business automation.' }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
      setState('done');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div role='status' className='rounded-3xl border border-royal/25 bg-pearl p-8'>
        <p className='font-serif text-3xl italic text-royal'>You are on the list.</p>
        <p className='mt-3 max-w-[40ch] text-[color:var(--text-on-light-muted)]'>Thank you. We will email you when AI and business automation opens. We will not use your address for anything else.</p>
      </div>
    );
  }

  const input = 'mt-2 w-full rounded-xl border border-royal/30 bg-pearl px-4 py-3 text-[16px] text-ink outline-none transition-colors focus:border-hot focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-hot)]';
  const label = 'block text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--text-on-light-muted)]';
  return (
    <form onSubmit={onSubmit} noValidate className='space-y-5 rounded-3xl border border-royal/20 bg-pearl/70 p-6 md:p-8'>
      <div>
        <label htmlFor='wl-name' className={label}>Name</label>
        <input id='wl-name' name='name' autoComplete='name' className={input} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'wl-name-e' : undefined} />
        {errors.name && <p id='wl-name-e' className='mt-1 text-sm text-pinktext'>{errors.name}</p>}
      </div>
      <div>
        <label htmlFor='wl-email' className={label}>Email</label>
        <input id='wl-email' name='email' type='email' autoComplete='email' className={input} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'wl-email-e' : undefined} />
        {errors.email && <p id='wl-email-e' className='mt-1 text-sm text-pinktext'>{errors.email}</p>}
      </div>
      <div>
        <label htmlFor='wl-biz' className={label}>Business <span className='normal-case tracking-normal'>(optional)</span></label>
        <input id='wl-biz' name='business' autoComplete='organization' className={input} />
      </div>
      <input name='website' tabIndex={-1} autoComplete='off' aria-hidden className='sr-only' />
      <p className='text-sm text-[color:var(--text-on-light-muted)]'>We will only use your email to tell you when this service opens.</p>
      <button type='submit' disabled={state === 'sending'} className='btn btn-accent min-h-[44px] disabled:opacity-60'>{state === 'sending' ? 'Sending...' : 'Join the waitlist'}</button>
      <p role='alert' className='min-h-[1.25rem] text-sm text-pinktext'>{state === 'error' ? msg : ''}</p>
    </form>
  );
}
