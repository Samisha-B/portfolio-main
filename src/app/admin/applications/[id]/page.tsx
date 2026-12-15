import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import AdminShell from '@/components/admin/AdminShell';
import ApplicationActions, { NotesForm } from '@/components/admin/ApplicationActions';
import QuoteBuilder, { type QuoteRow } from '@/components/admin/QuoteBuilder';
import PaymentActions from '@/components/admin/PaymentActions';
import ManualTools from '@/components/admin/ManualTools';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseServer } from '@/lib/supabaseServer';
import { ANSWER_LABELS, PAYMENT_LABELS, STATUS_LABELS, formatDate } from '@/lib/adminLabels';
import { findItem, formatINR } from '@/lib/pricingContent';
import { payLinkExpiry } from '@/lib/commercialTerms';
import type { Quote } from '@/lib/pricing';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const show = (v: unknown) => (Array.isArray(v) ? v.join(', ') : v === true ? 'Yes' : v === false ? 'No' : String(v ?? ''));

type Event = { id: number; created_at: string; actor: string; action: string; detail: string | null };
type Payment = { id: string; created_at: string; status: string; amount_paise: number; reference: string; payer_name: string | null; note: string | null };

const PAY_STATUS: Record<string, string> = { submitted: 'Submitted, awaiting your check', verified: 'Received', rejected: 'Rejected' };

export default async function ApplicationDetail({ params }: { params: { id: string } }) {
  const admin = await requireAdmin();
  if (!UUID.test(params.id)) notFound();

  const db = supabaseServer();
  const { data: app } = await db.from('applications').select('*').eq('id', params.id).maybeSingle();
  if (!app) notFound();

  // History is optional: if migration 0003 has not been run yet, this simply shows nothing.
  const ev = await db.from('application_events').select('id,created_at,actor,action,detail').eq('application_id', params.id).order('created_at', { ascending: false });
  const events = (ev.data || []) as Event[];

  // Payments need migration 0004 (and 0005 for more than one payment). Without them this stays empty.
  const pay = await db.from('payments').select('id,created_at,status,amount_paise,reference,payer_name,note').eq('application_id', params.id).order('created_at', { ascending: false });
  const payments = (pay.data || []) as Payment[];
  const live = payments.some((p) => p.status === 'submitted' || p.status === 'verified');
  const quote = (app.quote || null) as Quote | null;
  const canQuote = ['approved', 'awaiting_registration', 'awaiting_payment'].includes(app.status) && !live;

  const packageTotal = quote ? quote.oneTimeTotalPaise + quote.monthlyTotalPaise : 0;
  const received = payments.filter((p) => p.status === 'verified').reduce((s, p) => s + Number(p.amount_paise), 0);
  const balance = Math.max(0, packageTotal - received);

  const h = headers();
  const host = h.get('x-forwarded-host') || h.get('host');
  const proto = h.get('x-forwarded-proto') || 'http';
  const payUrl = app.pay_token && host ? `${proto}://${host}/pay/${app.pay_token}` : null;
  const expiry = payLinkExpiry(app.quote_created_at);
  const expired = expiry !== null && expiry.getTime() < Date.now();

  const initialRows: QuoteRow[] = quote
    ? quote.lines.map((l) => {
        const item = l.itemId ? findItem(l.itemId) : undefined;
        const editable = !item || item.from || item.custom;
        return { itemId: l.itemId || '__custom', label: l.itemId ? '' : l.label, qty: String(l.qty), price: editable ? String(l.unitPaise / 100) : '', cadence: l.cadence, eligible: l.discountEligible };
      })
    : [];

  const answers = (app.answers || {}) as Record<string, unknown>;
  const rows = ANSWER_LABELS.filter(([k]) => answers[k] !== undefined && show(answers[k]).trim() !== '');
  const registered = app.status === 'registered';

  return (
    <AdminShell email={admin.email} title={app.business_name} back={{ href: '/admin', label: 'Back to applications' }}>
      <dl className='grid gap-6 border-b border-peach/15 pb-8 sm:grid-cols-2 lg:grid-cols-4'>
        {[
          ['Reference', String(app.id).slice(0, 8).toUpperCase()],
          ['Received', formatDate(app.created_at)],
          ['Status', STATUS_LABELS[app.status] || app.status],
          ['Payment', PAYMENT_LABELS[app.payment_status] || app.payment_status],
          ['Slot', app.slot_id ? `0${app.slot_id}` : 'Not assigned'],
          ['Offer open when submitted', app.offer_open_at_submit ? 'Yes' : 'No'],
          ['Women-led', app.women_led ? 'Yes' : 'No'],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className='text-[11px] uppercase tracking-[0.22em] text-dusty'>{k}</dt>
            <dd className='mt-1 text-lg'>{v}</dd>
          </div>
        ))}
      </dl>

      <section aria-label='Actions' className='mt-8 border-b border-peach/15 pb-8'>
        <h2 className='font-display text-2xl font-light tracking-tightest'>Actions</h2>
        <div className='mt-4'><ApplicationActions id={app.id} status={app.status} slotId={app.slot_id} /></div>
      </section>

      <section aria-label='Quote and payment' className='mt-8 border-b border-peach/15 pb-8'>
        <h2 className='font-display text-2xl font-light tracking-tightest'>Quote and payment</h2>

        {quote && (
          <dl className='mt-4 max-w-lg border-t border-peach/15 text-sm'>
            {quote.lines.map((l, i) => (
              <div key={i} className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>{l.qty > 1 ? `${l.qty} × ` : ''}{l.label}</dt><dd>{formatINR(l.totalPaise)}{l.cadence === 'monthly' ? '/month' : ''}</dd></div>
            ))}
            {quote.firstThreeDiscountPaise > 0 && <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>First-three discount</dt><dd>-{formatINR(quote.firstThreeDiscountPaise)}</dd></div>}
            {quote.womenLedBenefitPaise > 0 && <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>Women-led discount (private)</dt><dd>-{formatINR(quote.womenLedBenefitPaise)}</dd></div>}
            <div className='flex justify-between gap-4 border-b border-peach/10 py-2 font-medium'><dt>One-time total</dt><dd>{formatINR(quote.oneTimeTotalPaise)}</dd></div>
            {quote.monthlyTotalPaise > 0 && <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>Package total (one-time plus first month)</dt><dd>{formatINR(packageTotal)}</dd></div>}
            <div className='flex justify-between gap-4 border-b border-peach/10 py-2 font-medium'><dt>{quote.advancePercent}% deposit</dt><dd>{formatINR(quote.advancePaise)}</dd></div>
            <div className='flex justify-between gap-4 border-b border-peach/10 py-2'><dt>Received so far</dt><dd>{formatINR(received)}</dd></div>
            <div className='flex justify-between gap-4 border-b border-peach/10 py-2 font-medium'><dt>Balance</dt><dd>{formatINR(balance)}</dd></div>
          </dl>
        )}

        {payUrl && (
          <p className='mt-4 break-all text-sm'>
            <span className='text-[11px] uppercase tracking-[0.22em] text-dusty'>Private payment link </span>
            <a href={payUrl} className='link-u' target='_blank' rel='noreferrer'>{payUrl}</a>
            <span className='mt-1 block text-peach/60'>
              {registered ? '' : expiry ? (expired ? `Expired on ${formatDate(expiry.toISOString())}. ` : `Valid until ${formatDate(expiry.toISOString())}. `) : ''}
              Send this link to the client yourself. Anyone with the link can see the fee summary.
            </span>
          </p>
        )}

        {payments.length > 0 && (
          <>
            <h3 className='mt-8 font-display text-xl font-light tracking-tightest'>Payments</h3>
            <ul className='mt-3 grid gap-4'>
              {payments.map((p) => (
                <li key={p.id} className='border border-peach/15 p-4 text-sm'>
                  <p><span className='font-medium'>{formatINR(Number(p.amount_paise))}</span> · ref <span className='break-all'>{p.reference}</span>{p.payer_name ? ` · ${p.payer_name}` : ''}</p>
                  <p className='mt-1 text-peach/60'>{formatDate(p.created_at)} · {PAY_STATUS[p.status] || p.status}{p.note ? ` · ${p.note}` : ''}</p>
                  {p.status === 'submitted' && <PaymentActions id={app.id} paymentId={p.id} amountRupees={String(Number(p.amount_paise) / 100)} />}
                </li>
              ))}
            </ul>
          </>
        )}

        {quote && (app.status === 'awaiting_payment' || registered) && (
          <ManualTools id={app.id} defaultRupees={String((registered ? balance : quote.advancePaise) / 100)} registered={registered} />
        )}

        {canQuote ? (
          <QuoteBuilder id={app.id} initialRows={initialRows} hasPayLink={Boolean(app.pay_token)} />
        ) : (
          <p className='mt-4 text-sm text-peach/70'>{live ? 'The quote is locked because a payment has been submitted.' : 'A quote can be created once the application is approved.'}</p>
        )}
      </section>

      <section aria-label='Notes' className='mt-8 max-w-2xl border-b border-peach/15 pb-8'>
        <NotesForm id={app.id} notes={app.internal_notes || ''} />
      </section>

      <h2 className='mt-10 font-display text-2xl font-light tracking-tightest'>Questionnaire answers</h2>
      <dl className='mt-4 border-t border-peach/15'>
        {rows.map(([k, label]) => (
          <div key={k} className='grid gap-1 border-b border-peach/10 py-3 md:grid-cols-12 md:gap-6'>
            <dt className='text-[11px] uppercase tracking-[0.22em] text-dusty md:col-span-3'>{label}</dt>
            <dd className='whitespace-pre-wrap break-words text-base text-peach/90 md:col-span-9'>{k === 'consentedAt' ? formatDate(String(answers[k])) : show(answers[k])}</dd>
          </div>
        ))}
      </dl>

      {events.length > 0 && (
        <>
          <h2 className='mt-10 font-display text-2xl font-light tracking-tightest'>History</h2>
          <ul className='mt-4 border-t border-peach/15'>
            {events.map((e) => (
              <li key={e.id} className='flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-peach/10 py-3 text-sm'>
                <span className='w-44 shrink-0 text-peach/60'>{formatDate(e.created_at)}</span>
                <span className='flex-1'>{e.action}{e.detail ? ` · ${e.detail}` : ''}</span>
                <span className='text-peach/60'>{e.actor}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </AdminShell>
  );
}
