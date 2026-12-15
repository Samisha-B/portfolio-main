'use server';
import { randomBytes } from 'crypto';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseServer } from '@/lib/supabaseServer';
import { formatINR } from '@/lib/pricingContent';

export type ManualState = { ok: boolean; message: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const REFERENCE = /^[A-Za-z0-9][A-Za-z0-9\-_/ ]{2,39}$/;
const fail = (message: string): ManualState => ({ ok: false, message });

// Server actions are public endpoints, so the admin check runs first, every time.
export async function regenerateLink(_prev: ManualState, fd: FormData): Promise<ManualState> {
  const admin = await requireAdmin();
  const id = String(fd.get('id') || '');
  if (!UUID.test(id)) return fail('Invalid application.');

  const db = supabaseServer();
  const { data: app } = await db.from('applications').select('id,status,quote').eq('id', id).maybeSingle();
  if (!app || !app.quote) return fail('Create a quote first.');
  if (app.status !== 'awaiting_payment') return fail('The link can only be regenerated while the application is awaiting payment.');
  const verified = await db.from('payments').select('id').eq('application_id', id).eq('status', 'verified').limit(1);
  if (verified.data && verified.data.length > 0) return fail('A payment has already been confirmed, so the link cannot be regenerated.');

  const now = new Date().toISOString();
  const res = await db
    .from('applications')
    .update({ pay_token: randomBytes(24).toString('base64url'), quote_created_at: now, updated_at: now })
    .eq('id', id)
    .eq('status', 'awaiting_payment')
    .select('id');
  if (res.error || !res.data || res.data.length === 0) {
    if (res.error) console.error('admin: link regenerate failed:', res.error.code, res.error.message);
    return fail('Could not regenerate the link. Refresh and try again.');
  }
  const ev = await db.from('application_events').insert({ application_id: id, actor: admin.email, action: 'Payment link regenerated', detail: 'The old link no longer works' });
  if (ev.error) console.error('admin: could not write history:', ev.error.code, ev.error.message);

  revalidatePath(`/admin/applications/${id}`);
  return { ok: true, message: 'New link created. The old one no longer works.' };
}

// Records a payment you have already checked in your bank or UPI app: the deposit, or a later balance payment.
// Any amount is accepted, so you can be flexible, but the total received can never exceed the package total.
export async function recordPayment(_prev: ManualState, fd: FormData): Promise<ManualState> {
  const admin = await requireAdmin();
  const id = String(fd.get('id') || '');
  const reference = String(fd.get('reference') || '').trim();
  const note = String(fd.get('note') || '').trim().slice(0, 300);
  const rupees = Number(String(fd.get('amount') || '').replace(/,/g, ''));
  if (!UUID.test(id)) return fail('Invalid application.');
  if (!REFERENCE.test(reference)) return fail('Enter the payment reference from your bank or UPI app (3 to 40 letters and numbers).');
  if (!Number.isFinite(rupees) || rupees <= 0 || rupees > 10_000_000) return fail('Enter the amount you received, in rupees.');
  const amountPaise = Math.round(rupees * 100);

  const db = supabaseServer();
  const { data: app } = await db.from('applications').select('id,status,quote').eq('id', id).maybeSingle();
  if (!app || !app.quote) return fail('Create a quote first.');
  if (app.status !== 'awaiting_payment' && app.status !== 'registered') return fail('Payments can be recorded while the application is awaiting payment or registered.');

  const existing = await db.from('payments').select('status,amount_paise').eq('application_id', id).in('status', ['submitted', 'verified']);
  const rows = existing.data || [];
  if (rows.some((p) => p.status === 'submitted')) return fail('A payment is waiting for your check. Confirm or reject it in the list above first.');
  const received = rows.reduce((s, p) => s + Number(p.amount_paise), 0);
  const q = app.quote as { oneTimeTotalPaise?: number; monthlyTotalPaise?: number };
  const total = (Number(q.oneTimeTotalPaise) || 0) + (Number(q.monthlyTotalPaise) || 0);
  if (total > 0 && received + amountPaise > total) {
    return fail(`This would take the total received above the package total of ${formatINR(total)}. ${formatINR(received)} has been received so far.`);
  }

  const now = new Date().toISOString();
  const ins = await db.from('payments').insert({
    application_id: id, method: 'upi_qr', status: 'verified', amount_paise: amountPaise, reference,
    note: note || 'Recorded by admin', verified_by: admin.email, verified_at: now,
  });
  if (ins.error) {
    if (ins.error.code === '23505') return fail('This reference has already been used for another payment.');
    console.error('admin: could not record payment:', ins.error.code, ins.error.message);
    return fail('Could not record the payment. If this is a second payment, run migration 0005 first.');
  }

  const firstPayment = app.status === 'awaiting_payment';
  if (firstPayment) {
    const upd = await db.from('applications').update({ payment_status: 'paid', status: 'registered', updated_at: now }).eq('id', id).eq('status', 'awaiting_payment');
    if (upd.error) console.error('admin: could not update application after recording payment:', upd.error.code, upd.error.message);
  }

  const ev = await db.from('application_events').insert({
    application_id: id, actor: admin.email,
    action: firstPayment ? 'Payment recorded by admin. Status: Registered' : 'Further payment recorded by admin',
    detail: `${formatINR(amountPaise)} · ref ${reference} · ${formatINR(received + amountPaise)} received in total`,
  });
  if (ev.error) console.error('admin: could not write history:', ev.error.code, ev.error.message);

  revalidatePath(`/admin/applications/${id}`);
  revalidatePath('/admin');
  return { ok: true, message: firstPayment ? 'Payment recorded. The application is now Registered.' : 'Payment recorded.' };
}
