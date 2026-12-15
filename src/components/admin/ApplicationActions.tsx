'use client';
import type { ReactNode } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { applicationAction, type ActionState } from '@/app/admin/applications/actions';

const initial: ActionState = { ok: false, message: '' };

function Btn({ intent, children, accent = false, confirmText }: { intent: string; children: ReactNode; accent?: boolean; confirmText?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type='submit'
      name='intent'
      value={intent}
      disabled={pending}
      onClick={confirmText ? (e) => { if (!window.confirm(confirmText)) e.preventDefault(); } : undefined}
      className={accent ? 'btn btn-accent disabled:opacity-60' : 'border border-peach/30 px-4 py-2 text-[11px] uppercase tracking-[0.18em] hover:border-orchid disabled:opacity-60'}
    >
      {pending ? 'Working...' : children}
    </button>
  );
}

function Message({ state }: { state: ActionState }) {
  if (!state.message) return null;
  return <p role='status' className={`mt-4 text-sm ${state.ok ? 'text-peach/80' : 'text-bloom'}`}>{state.ok ? '✓' : '⚠'} {state.message}</p>;
}

export default function ApplicationActions({ id, status, slotId }: { id: string; status: string; slotId: number | null }) {
  const [state, action] = useFormState(applicationAction, initial);
  return (
    <form action={action}>
      <input type='hidden' name='id' value={id} />
      <div className='flex flex-wrap items-center gap-3'>
        {status === 'new' && <Btn intent='review'>Start review</Btn>}
        {(status === 'new' || status === 'under_review') && <Btn intent='approve' accent>Approve</Btn>}
        {(status === 'new' || status === 'under_review' || (status === 'approved' && !slotId)) && <Btn intent='reject' confirmText='Reject this application?'>Reject</Btn>}
        {status === 'approved' && !slotId && <Btn intent='assign' accent confirmText='Assign the next available launch slot to this application?'>Assign slot</Btn>}
        {status === 'awaiting_registration' && <Btn intent='payment' accent>Mark awaiting payment</Btn>}
        {status === 'awaiting_payment' && <Btn intent='registered' accent>Mark registered</Btn>}
        {status === 'rejected' && <Btn intent='review'>Reopen for review</Btn>}
        {status === 'registered' && <p className='text-sm text-peach/70'>This client is registered.</p>}
      </div>
      <Message state={state} />
    </form>
  );
}

function SaveBtn() {
  const { pending } = useFormStatus();
  return <button type='submit' name='intent' value='note' disabled={pending} className='border border-peach/30 px-4 py-2 text-[11px] uppercase tracking-[0.18em] hover:border-orchid disabled:opacity-60'>{pending ? 'Saving...' : 'Save notes'}</button>;
}

export function NotesForm({ id, notes }: { id: string; notes: string }) {
  const [state, action] = useFormState(applicationAction, initial);
  return (
    <form action={action}>
      <input type='hidden' name='id' value={id} />
      <label htmlFor='notes' className='block text-[11px] uppercase tracking-[0.22em] text-dusty'>Internal notes</label>
      <textarea id='notes' name='notes' defaultValue={notes} rows={4} maxLength={4000} className='mt-2 block w-full border border-peach/30 bg-ink/40 px-4 py-3 text-base text-peach focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid' />
      <div className='mt-3'><SaveBtn /></div>
      <Message state={state} />
    </form>
  );
}
