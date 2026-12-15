'use client';
import { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { quoteAction, type QuoteState } from '@/app/admin/applications/quoteActions';
import { CATALOG, CATEGORIES, findItem, formatINR } from '@/lib/pricingContent';

export type QuoteRow = { itemId: string; label: string; qty: string; price: string; cadence: 'one_time' | 'monthly'; eligible: boolean };

const CUSTOM = '__custom';
const blank = (): QuoteRow => ({ itemId: '', label: '', qty: '1', price: '', cadence: 'one_time', eligible: true });
const needsPrice = (id: string) => { const i = findItem(id); return Boolean(i && (i.from || i.custom)); };

const field = 'block w-full border border-peach/30 bg-ink/40 px-3 py-2 text-base text-peach focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid';
const small = 'text-[11px] uppercase tracking-[0.22em] text-dusty';
const initial: QuoteState = { ok: false, message: '' };

function Submit({ intent, accent = false, children }: { intent: string; accent?: boolean; children: string }) {
  const { pending } = useFormStatus();
  return (
    <button type='submit' name='intent' value={intent} disabled={pending}
      className={accent ? 'btn btn-accent disabled:opacity-60' : 'border border-peach/30 px-4 py-2 text-[11px] uppercase tracking-[0.18em] hover:border-orchid disabled:opacity-60'}>
      {pending ? 'Working...' : children}
    </button>
  );
}

export default function QuoteBuilder({ id, initialRows, hasPayLink }: { id: string; initialRows: QuoteRow[]; hasPayLink: boolean }) {
  const [rows, setRows] = useState<QuoteRow[]>(initialRows.length ? initialRows : [blank()]);
  const [state, action] = useFormState(quoteAction, initial);
  const set = (i: number, patch: Partial<QuoteRow>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  const payload = JSON.stringify(
    rows.filter((r) => r.itemId).map((r) => {
      const p = parseFloat(r.price);
      const unitPaise = Number.isFinite(p) && p > 0 ? Math.round(p * 100) : undefined;
      const qty = Number(r.qty) || 1;
      return r.itemId === CUSTOM
        ? { label: r.label, qty, unitPaise, cadence: r.cadence, discountEligible: r.eligible }
        : { itemId: r.itemId, qty, unitPaise: needsPrice(r.itemId) ? unitPaise : undefined, discountEligible: r.eligible };
    }),
  );
  const p = state.preview;

  return (
    <form action={action} className='mt-6'>
      <input type='hidden' name='id' value={id} />
      <input type='hidden' name='lines' value={payload} />
      <h3 className='font-display text-xl font-light tracking-tightest'>{hasPayLink ? 'Edit the quote' : 'Build the quote'}</h3>
      <p className='mt-2 max-w-2xl text-sm text-peach/70'>Discounts are applied automatically. Items marked onwards or custom need the agreed price. Monthly items are never discounted automatically. The 50% deposit is calculated on the one-time total plus one month of any monthly services.</p>

      <ul className='mt-5 grid gap-4'>
        {rows.map((r, i) => {
          const item = findItem(r.itemId);
          const monthly = r.itemId === CUSTOM ? r.cadence === 'monthly' : item?.cadence === 'monthly';
          return (
            <li key={i} className='grid gap-3 border border-peach/15 p-4 md:grid-cols-12'>
              <div className='md:col-span-5'>
                <label htmlFor={`item-${i}`} className={small}>Service</label>
                <select id={`item-${i}`} value={r.itemId} onChange={(e) => set(i, { itemId: e.target.value })} className={`${field} mt-1`}>
                  <option value=''>Choose a service</option>
                  {CATEGORIES.map((c) => (
                    <optgroup key={c.id} label={c.title}>
                      {CATALOG.filter((x) => x.category === c.id).map((x) => (
                        <option key={x.id} value={x.id}>{x.name}{x.custom ? ' (custom quote)' : ` (${formatINR(x.paise)}${x.cadence === 'monthly' ? '/month' : ''}${x.from ? ' onwards' : ''})`}</option>
                      ))}
                    </optgroup>
                  ))}
                  <option value={CUSTOM}>Custom line</option>
                </select>
              </div>
              {r.itemId === CUSTOM && (
                <div className='md:col-span-3'>
                  <label htmlFor={`label-${i}`} className={small}>Description</label>
                  <input id={`label-${i}`} value={r.label} maxLength={120} onChange={(e) => set(i, { label: e.target.value })} className={`${field} mt-1`} />
                </div>
              )}
              {(r.itemId === CUSTOM || needsPrice(r.itemId)) && (
                <div className='md:col-span-2'>
                  <label htmlFor={`price-${i}`} className={small}>Agreed price (INR)</label>
                  <input id={`price-${i}`} inputMode='decimal' value={r.price} onChange={(e) => set(i, { price: e.target.value })} className={`${field} mt-1`} />
                </div>
              )}
              {r.itemId === CUSTOM && (
                <div className='md:col-span-2'>
                  <label htmlFor={`cad-${i}`} className={small}>Billed</label>
                  <select id={`cad-${i}`} value={r.cadence} onChange={(e) => set(i, { cadence: e.target.value as 'one_time' | 'monthly' })} className={`${field} mt-1`}>
                    <option value='one_time'>One time</option>
                    <option value='monthly'>Monthly</option>
                  </select>
                </div>
              )}
              <div className='md:col-span-1'>
                <label htmlFor={`qty-${i}`} className={small}>Qty</label>
                <input id={`qty-${i}`} inputMode='numeric' value={r.qty} onChange={(e) => set(i, { qty: e.target.value })} className={`${field} mt-1`} />
              </div>
              <div className='flex items-end justify-between gap-3 md:col-span-12'>
                {!monthly ? (
                  <label className='flex items-center gap-2 text-sm'>
                    <input type='checkbox' checked={r.eligible} onChange={(e) => set(i, { eligible: e.target.checked })} className='h-4 w-4 accent-orchid' />
                    Discount applies to this line
                  </label>
                ) : <span className='text-sm text-peach/60'>Monthly: no automatic discount</span>}
                <button type='button' onClick={() => setRows((rs) => (rs.length > 1 ? rs.filter((_, j) => j !== i) : [blank()]))} className='link-u text-[11px] uppercase tracking-[0.18em]'>Remove line</button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className='mt-4'>
        <button type='button' onClick={() => setRows((rs) => [...rs, blank()])} className='border border-peach/30 px-4 py-2 text-[11px] uppercase tracking-[0.18em] hover:border-orchid'>Add line</button>
      </div>

      <div className='mt-6 flex flex-wrap items-center gap-3'>
        <Submit intent='preview'>Preview totals</Submit>
        <Submit intent='save' accent>{hasPayLink ? 'Save quote' : 'Save quote and create payment link'}</Submit>
      </div>
      {state.message && <p role='status' className={`mt-4 text-sm ${state.ok ? 'text-peach/80' : 'text-bloom'}`}>{state.ok ? '✓' : '⚠'} {state.message}</p>}

      {p && (
        <dl className='mt-5 max-w-lg border-t border-peach/15 text-sm'>
          {p.lines.map((l, i) => (
            <div key={i} className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>{l.qty > 1 ? `${l.qty} × ` : ''}{l.label}</dt><dd>{formatINR(l.totalPaise)}{l.cadence === 'monthly' ? '/month' : ''}</dd></div>
          ))}
          <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>One-time subtotal</dt><dd>{formatINR(p.oneTimeSubtotalPaise)}</dd></div>
          {p.firstThreeDiscountPaise > 0 && <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>First-three discount</dt><dd>-{formatINR(p.firstThreeDiscountPaise)}</dd></div>}
          {p.womenLedBenefitPaise > 0 && <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>Women-led discount (private)</dt><dd>-{formatINR(p.womenLedBenefitPaise)}</dd></div>}
          <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>Registration fee</dt><dd>{formatINR(p.registrationFeePaise)}</dd></div>
          <div className='flex justify-between gap-4 border-b border-peach/10 py-2 font-medium'><dt>One-time total</dt><dd>{formatINR(p.oneTimeTotalPaise)}</dd></div>
          {p.monthlyTotalPaise > 0 && <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>Monthly services</dt><dd>{formatINR(p.monthlyTotalPaise)}/month</dd></div>}
          <div className='flex justify-between gap-4 border-b border-peach/10 py-2 font-medium'><dt>{p.advancePercent}% deposit</dt><dd>{formatINR(p.advancePaise)}</dd></div>
        </dl>
      )}
    </form>
  );
}
