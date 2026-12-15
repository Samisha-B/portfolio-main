'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { recordPayment, regenerateLink, type ManualState } from '@/app/admin/applications/manualActions';

const initial: ManualState = { ok: false, message: '' };
const field = 'mt-1 block w-full border border-peach/30 bg-ink/40 px-3 py-2 text-base text-peach focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid';
const small = 'block text-[11px] uppercase tracking-[0.22em] text-dusty';

function Btn({ accent = false, confirmText, children }: { accent?: boolean; confirmText: string; children: string }) {
  const { pending } = useFormStatus();
  return (
    <button type='submit' disabled={pending}
      onClick={(e) => { if (!window.confirm(confirmText)) e.preventDefault(); }}
      className={accent ? 'btn btn-accent disabled:opacity-60' : 'border border-peach/30 px-4 py-2 text-[11px] uppercase tracking-[0.18em] hover:border-orchid disabled:opacity-60'}>
      {pending ? 'Working...' : children}
    </button>
  );
}

function Msg({ s }: { s: ManualState }) {
  return s.message ? <p role='status' className={`mt-3 text-sm ${s.ok ? 'text-peach/80' : 'text-bloom'}`}>{s.ok ? '✓' : '⚠'} {s.message}</p> : null;
}

export default function ManualTools({ id, defaultRupees, registered }: { id: string; defaultRupees: string; registered: boolean }) {
  const [rec, recAction] = useFormState(recordPayment, initial);
  const [reg, regAction] = useFormState(regenerateLink, initial);
  return (
    <div className='mt-8 grid gap-8 md:grid-cols-2'>
      <form action={recAction} className='border border-peach/15 p-4'>
        <input type='hidden' name='id' value={id} />
        <h3 className='font-display text-xl font-light tracking-tightest'>{registered ? 'Record a further payment' : 'Record a payment you received'}</h3>
        <p className='mt-2 text-sm text-peach/70'>{registered ? 'Use this for balance payments. Any amount is accepted, up to the package total.' : 'Use this after checking your bank or UPI app, for example if the client paid but did not send a reference. Any amount is accepted.'}</p>
        <label htmlFor='rec-ref' className={`${small} mt-4`}>Payment reference</label>
        <input id='rec-ref' name='reference' required maxLength={40} autoComplete='off' className={field} />
        <label htmlFor='rec-amt' className={`${small} mt-3`}>Amount received (INR)</label>
        <input id='rec-amt' name='amount' required inputMode='decimal' defaultValue={defaultRupees} className={field} />
        <label htmlFor='rec-note' className={`${small} mt-3`}>Note (optional)</label>
        <input id='rec-note' name='note' maxLength={300} className={field} />
        <div className='mt-4'><Btn accent confirmText='Confirm that this payment has reached your account?'>Record payment</Btn></div>
        <Msg s={rec} />
      </form>

      {!registered && (
        <form action={regAction} className='border border-peach/15 p-4'>
          <input type='hidden' name='id' value={id} />
          <h3 className='font-display text-xl font-light tracking-tightest'>Regenerate the payment link</h3>
          <p className='mt-2 text-sm text-peach/70'>Creates a new private link and a fresh 14-day window. The old link stops working straight away. Use it if a link was shared by mistake or has expired.</p>
          <div className='mt-4'><Btn confirmText='Create a new payment link? The old one will stop working.'>Regenerate link</Btn></div>
          <Msg s={reg} />
        </form>
      )}
    </div>
  );
}
