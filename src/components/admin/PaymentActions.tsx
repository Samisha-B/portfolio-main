'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { paymentAction, type PaymentState } from '@/app/admin/applications/paymentActions';

const initial: PaymentState = { ok: false, message: '' };
const field = 'mt-1 block w-full max-w-md border border-peach/30 bg-ink/40 px-3 py-2 text-base text-peach focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid';
const label = 'block text-[11px] uppercase tracking-[0.22em] text-dusty';

function Btn({ intent, accent = false, confirmText, children }: { intent: string; accent?: boolean; confirmText: string; children: string }) {
  const { pending } = useFormStatus();
  return (
    <button type='submit' name='intent' value={intent} disabled={pending}
      onClick={(e) => { if (!window.confirm(confirmText)) e.preventDefault(); }}
      className={accent ? 'btn btn-accent disabled:opacity-60' : 'border border-peach/30 px-4 py-2 text-[11px] uppercase tracking-[0.18em] hover:border-orchid disabled:opacity-60'}>
      {pending ? 'Working...' : children}
    </button>
  );
}

export default function PaymentActions({ id, paymentId, amountRupees }: { id: string; paymentId: string; amountRupees: string }) {
  const [state, action] = useFormState(paymentAction, initial);
  return (
    <form action={action} className='mt-3'>
      <input type='hidden' name='id' value={id} />
      <input type='hidden' name='paymentId' value={paymentId} />
      <label htmlFor={`amt-${paymentId}`} className={label}>Amount actually received (INR)</label>
      <input id={`amt-${paymentId}`} name='amount' inputMode='decimal' defaultValue={amountRupees} className={field} />
      <label htmlFor={`note-${paymentId}`} className={`${label} mt-3`}>Note (optional, for a rejection)</label>
      <input id={`note-${paymentId}`} name='note' maxLength={300} className={field} />
      <div className='mt-3 flex flex-wrap items-center gap-3'>
        <Btn intent='verify' accent confirmText='Confirm that this amount has reached your account with this reference? The application will be marked Paid and Registered.'>Confirm payment received</Btn>
        <Btn intent='reject' confirmText='Reject this payment reference?'>Reject</Btn>
      </div>
      {state.message && <p role='status' className={`mt-3 text-sm ${state.ok ? 'text-peach/80' : 'text-bloom'}`}>{state.ok ? '✓' : '⚠'} {state.message}</p>}
    </form>
  );
}
