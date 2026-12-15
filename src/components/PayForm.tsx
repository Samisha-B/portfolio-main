'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { submitPayment, type PayState } from '@/app/pay/actions';

const initial: PayState = { ok: false, message: '' };
const field = 'mt-2 block w-full border border-blush/30 bg-ink/40 px-4 py-3 text-base text-blush focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid';

function Submit() {
  const { pending } = useFormStatus();
  return <button type='submit' disabled={pending} className='btn btn-accent disabled:opacity-60'>{pending ? 'Sending...' : 'I have paid'}</button>;
}

export default function PayForm({ token }: { token: string }) {
  const [state, action] = useFormState(submitPayment, initial);
  return (
    <form action={action} className='mt-8 max-w-md'>
      <input type='hidden' name='token' value={token} />
      <label htmlFor='reference' className='block text-[11px] uppercase tracking-[0.22em] text-blush/60'>Transaction reference (UTR or UPI reference number)</label>
      <input id='reference' name='reference' required minLength={6} maxLength={40} autoComplete='off' className={field} />
      <label htmlFor='payerName' className='mt-5 block text-[11px] uppercase tracking-[0.22em] text-blush/60'>Name on the paying account (optional)</label>
      <input id='payerName' name='payerName' maxLength={100} autoComplete='off' className={field} />
      <div className='mt-6'><Submit /></div>
      {state.message && <p role='status' className={`mt-4 text-sm ${state.ok ? 'text-blush/85' : 'text-bloom'}`}>{state.ok ? '✓' : '⚠'} {state.message}</p>}
    </form>
  );
}
