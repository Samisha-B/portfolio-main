'use client';
import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { contactContent } from '@/lib/contactContent';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;
type State = 'idle' | 'sending' | 'success' | 'error';

const field = 'mt-2 w-full rounded-xl border border-royal/30 bg-pearl px-4 py-3 text-[16px] text-ink outline-none transition-colors placeholder:text-ink/50 focus:border-hot focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-hot)]';
const label = 'block text-[11px] font-medium uppercase tracking-[0.18em] text-[color:var(--text-on-light-muted)]';

// One enquiry form. Posts to /api/enquiry (name, business, email, service, message, budget, honeypot 'website').
export default function ContactForm({ defaultService }: { defaultService?: string }) {
  const [state, setState] = useState<State>('idle');
  const [msg, setMsg] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const done = useRef<HTMLDivElement>(null);
  const notSure = contactContent.services[contactContent.services.length - 1];
  const start = (defaultService ? contactContent.services.find((s) => s.toLowerCase().startsWith(defaultService.toLowerCase())) : undefined) ?? notSure;

  function validate(d: Record<string, string>): Errors {
    const e: Errors = {};
    if (!d.name?.trim()) e.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test((d.email ?? '').trim())) e.email = 'Please enter a valid email address.';
    if (!d.message?.trim() || d.message.trim().length < 10) e.message = 'Please tell us a little about your project (at least a sentence).';
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
      setState('success');
      form.reset();
      setTimeout(() => done.current?.focus(), 50);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div ref={done} tabIndex={-1} role='status' className='rounded-3xl border border-royal/25 bg-pearl p-8 outline-none md:p-10'>
        <p className='font-serif text-4xl italic leading-tight text-royal'>Thank you.</p>
        <p className='mt-3 max-w-[40ch] text-[color:var(--text-on-light-muted)]'>We have your enquiry and will be in touch soon.{contactContent.responseTime ? ` ${contactContent.responseTime}` : ''}</p>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] && <p id={`c-${k}-e`} className='mt-1 text-sm text-pinktext'>{errors[k]}</p>;
  const aria = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `c-${k}-e` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className='grid gap-x-8 gap-y-6 rounded-3xl border border-royal/20 bg-pearl/70 p-6 md:grid-cols-2 md:p-9'>
      <div><label htmlFor='c-name' className={label}>Name</label><input id='c-name' name='name' autoComplete='name' className={field} {...aria('name')} />{err('name')}</div>
      <div><label htmlFor='c-business' className={label}>Business name</label><input id='c-business' name='business' autoComplete='organization' className={field} /></div>
      <div><label htmlFor='c-email' className={label}>Email</label><input id='c-email' name='email' type='email' autoComplete='email' className={field} {...aria('email')} />{err('email')}</div>
      <div>
        <label htmlFor='c-service' className={label}>Service</label>
        <select id='c-service' name='service' defaultValue={start} className={field}>{contactContent.services.map((o) => <option key={o}>{o}</option>)}</select>
      </div>
      <div className='md:col-span-2'><label htmlFor='c-message' className={label}>Project description</label><textarea id='c-message' name='message' rows={5} className={field} {...aria('message')} />{err('message')}</div>
      <div className='md:col-span-2'><label htmlFor='c-budget' className={label}>Estimated budget <span className='normal-case tracking-normal'>(optional)</span></label><input id='c-budget' name='budget' className={field} /></div>
      <input name='website' tabIndex={-1} autoComplete='off' aria-hidden className='sr-only' />
      <div className='md:col-span-2'>
        <p className='mb-5 text-sm text-[color:var(--text-on-light-muted)]'>We only use your details to reply to this enquiry. See our <Link href='/privacy' className='link-u'>privacy policy</Link>.</p>
        <button type='submit' disabled={state === 'sending'} className='btn btn-accent min-h-[44px] disabled:opacity-60'>{state === 'sending' ? 'Sending...' : 'Send enquiry'} <span aria-hidden className='arr'>→</span></button>
        <p role='alert' className='mt-4 min-h-[1.25rem] text-sm font-medium text-pinktext'>{state === 'error' ? msg : ''}</p>
      </div>
    </form>
  );
}
