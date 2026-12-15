'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { submitPayment, type PayState } from '@/app/pay/actions';

const initial: PayState = { ok: false, message: '' };
const field = 'mt-2 block w-full border border-blush/30 bg-ink/40 px-4 py-3 text-base text-blush focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid';
const label = 'block text-[11px] uppercase tracking-[0.22em] text-blush/60';

function Submit() {
  const { pending } = useFormStatus();
  return <button type='submit' disabled={pending} className='btn btn-accent disabled:opacity-60'>{pending ? 'Sending...' : 'I have paid'}</button>;
}

export default function PayForm({ token, suggestedRupees }: { token: string; suggestedRupees: string }) {
  const [state, action] = useFormState(submitPayment, initial);
  return (
    <form action={action} className='mt-8 max-w-md'>
      <input type='hidden' name='token' value={token} />
      <label htmlFor='amount' className={label}>Amount you paid (INR)</label>
      <input id='amount' name='amount' required inputMode='decimal' defaultValue={suggestedRupees} autoComplete='off' className={field} />
      <label htmlFor='reference' className={`${label} mt-5`}>Transaction reference (UTR or UPI reference number)</label>
      <input id='reference' name='reference' required minLength={6} maxLength={40} autoComplete='off' className={field} />
      <label htmlFor='payerName' className={`${label} mt-5`}>Name on the paying account (optional)</label>
      <input id='payerName' name='payerName' maxLength={100} autoComplete='off' className={field} />
      <div className='mt-6'><Submit /></div>
      {state.message && <p role='status' className={`mt-4 text-sm ${state.ok ? 'text-blush/85' : 'text-bloom'}`}>{state.ok ? '✓' : '⚠'} {state.message}</p>}
    </form>
  );
}
