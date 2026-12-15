'use client';
import { useFormState, useFormStatus } from 'react-dom';
import Link from 'next/link';
import { saveSlot, type SlotState } from '@/app/admin/slots/actions';

export type SlotRow = {
  id: number;
  status: string;
  public_visible: boolean;
  client_name: string | null;
  category: string | null;
  site_url: string | null;
  preview_image: string | null;
  preview_mode?: string | null;
  description: string | null;
  services: string[] | null;
  review_quote: string | null;
  review_author: string | null;
  case_study_href: string | null;
};

const inputCls = 'mt-2 block w-full border border-peach/30 bg-ink/40 px-4 py-3 text-base text-peach focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid';
const labelCls = 'block text-[11px] uppercase tracking-[0.22em] text-dusty';
const initial: SlotState = { ok: false, message: '' };

function Save({ id }: { id: number }) {
  const { pending } = useFormStatus();
  return <button type='submit' disabled={pending} className='btn btn-accent disabled:opacity-60'>{pending ? 'Saving...' : `Save slot 0${id}`}</button>;
}

export default function SlotForm({ slot, assignedTo }: { slot: SlotRow; assignedTo: { id: string; name: string } | null }) {
  const [state, action] = useFormState(saveSlot, initial);
  const f = `s${slot.id}`;
  return (
    <form action={action} className='border border-peach/20 p-6 md:p-8'>
      <input type='hidden' name='id' value={slot.id} />
      <div className='flex flex-wrap items-baseline justify-between gap-4'>
        <h2 className='font-display text-2xl font-light tracking-tightest'><span className='font-serif italic text-bloom'>0{slot.id}</span> Slot</h2>
        {assignedTo && (
          <p className='text-sm text-peach/70'>Assigned to <Link className='link-u' href={`/admin/applications/${assignedTo.id}`}>{assignedTo.name}</Link></p>
        )}
      </div>

      <div className='mt-6 grid gap-6 md:grid-cols-2'>
        <div>
          <label htmlFor={`${f}-status`} className={labelCls}>Status</label>
          <select id={`${f}-status`} name='status' defaultValue={slot.status} className={inputCls}>
            <option value='available'>Available</option>
            <option value='booked'>Booked</option>
            <option value='in_progress'>In progress</option>
            <option value='completed'>Completed</option>
          </select>
        </div>
        <div className='flex items-end'>
          <label className='flex cursor-pointer items-center gap-3 text-base'>
            <input type='checkbox' name='public_visible' defaultChecked={slot.public_visible} className='h-4 w-4 accent-orchid' />
            Show client details on the public site
          </label>
        </div>
        <div><label htmlFor={`${f}-name`} className={labelCls}>Client name</label><input id={`${f}-name`} name='client_name' defaultValue={slot.client_name || ''} className={inputCls} /></div>
        <div><label htmlFor={`${f}-cat`} className={labelCls}>Business category</label><input id={`${f}-cat`} name='category' defaultValue={slot.category || ''} className={inputCls} /></div>
        <div><label htmlFor={`${f}-url`} className={labelCls}>Website address</label><input id={`${f}-url`} name='site_url' defaultValue={slot.site_url || ''} placeholder='https://...' className={inputCls} /></div>
        <div>
          <label htmlFor={`${f}-mode`} className={labelCls}>What the card shows</label>
          <select id={`${f}-mode`} name='preview_mode' defaultValue={slot.preview_mode === 'live' ? 'live' : 'image'} className={inputCls}>
            <option value='image'>A still preview image</option>
            <option value='live'>The live website, running in the card</option>
          </select>
          <p className='mt-2 text-sm text-peach/60'>The live option needs an https address, and the site must allow being embedded. It is checked when you save.</p>
        </div>
        <div className='md:col-span-2'><label htmlFor={`${f}-img`} className={labelCls}>Preview image (used when the live site is off)</label><input id={`${f}-img`} name='preview_image' defaultValue={slot.preview_image || ''} placeholder='/images/client.jpg' className={inputCls} /></div>
        <div className='md:col-span-2'><label htmlFor={`${f}-desc`} className={labelCls}>Short project description</label><textarea id={`${f}-desc`} name='description' defaultValue={slot.description || ''} rows={3} className={inputCls} /></div>
        <div className='md:col-span-2'><label htmlFor={`${f}-svc`} className={labelCls}>Services delivered (separate with commas)</label><input id={`${f}-svc`} name='services' defaultValue={(slot.services || []).join(', ')} className={inputCls} /></div>
        <div className='md:col-span-2'><label htmlFor={`${f}-quote`} className={labelCls}>Client review (only a real, approved one)</label><textarea id={`${f}-quote`} name='review_quote' defaultValue={slot.review_quote || ''} rows={3} className={inputCls} /></div>
        <div><label htmlFor={`${f}-author`} className={labelCls}>Reviewer name and role</label><input id={`${f}-author`} name='review_author' defaultValue={slot.review_author || ''} className={inputCls} /></div>
        <div><label htmlFor={`${f}-case`} className={labelCls}>Case study link (optional)</label><input id={`${f}-case`} name='case_study_href' defaultValue={slot.case_study_href || ''} placeholder='/work/name' className={inputCls} /></div>
      </div>

      <div className='mt-6 flex flex-wrap items-center gap-4'>
        <Save id={slot.id} />
        {state.message && <p role='status' className={`text-sm ${state.ok ? 'text-peach/80' : 'text-bloom'}`}>{state.ok ? '✓' : '⚠'} {state.message}</p>}
      </div>
    </form>
  );
}
