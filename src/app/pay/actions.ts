'use server';
import { revalidatePath } from 'next/cache';
import { supabaseConfigured, supabaseServer } from '@/lib/supabaseServer';
import { formatINR } from '@/lib/pricingContent';
import { payLinkExpiry } from '@/lib/commercialTerms';

export type PayState = { ok: boolean; message: string };

const TOKEN = /^[A-Za-z0-9_-]{20,64}$/;
const REFERENCE = /^[A-Za-z0-9][A-Za-z0-9\-_/]{5,39}$/;
const fail = (message: string): PayState => ({ ok: false, message });

// The applicant reports what they paid and the payment reference. Nothing is marked paid until a team member confirms it.
export async function submitPayment(_prev: PayState, fd: FormData): Promise<PayState> {
  const token = String(fd.get('token') || '');
  const reference = String(fd.get('reference') || '').trim();
  const payerName = String(fd.get('payerName') || '').trim().slice(0, 100);
  const rupees = Number(String(fd.get('amount') || '').replace(/,/g, ''));
  if (!TOKEN.test(token)) return fail('This payment link is not valid.');
  if (!REFERENCE.test(reference)) return fail('Enter the transaction reference from your payment app (6 to 40 letters and numbers).');
  if (!Number.isFinite(rupees) || rupees <= 0) return fail('Enter the amount you paid, in rupees.');
  const amount = Math.round(rupees * 100);
  if (!supabaseConfigured()) return fail('Payments are not available right now.');

  const db = supabaseServer();
  const { data: app } = await db.from('applications').select('id,status,quote,quote_created_at').eq('pay_token', token).maybeSingle();
  if (!app || !app.quote) return fail('This payment link is not valid.');
  if (app.status !== 'awaiting_payment') return fail('This payment link is not active.');
  const expiry = payLinkExpiry(app.quote_created_at);
  if (expiry && expiry.getTime() < Date.now()) return fail('This payment link has expired. Please contact us for a new one.');

  const q = app.quote as { oneTimeTotalPaise?: number; monthlyTotalPaise?: number };
  const packageTotal = (Number(q.oneTimeTotalPaise) || 0) + (Number(q.monthlyTotalPaise) || 0);
  if (packageTotal <= 0) return fail('This payment link is not valid.');
  if (amount > packageTotal) return fail(`The amount cannot be more than the package total of ${formatINR(packageTotal)}.`);

  const ins = await db.from('payments').insert({ application_id: app.id, method: 'upi_qr', status: 'submitted', amount_paise: amount, reference, payer_name: payerName || null });
  if (ins.error) {
    if (ins.error.code === '23505') {
      return fail(ins.error.message.includes('payments_reference_uniq') ? 'This reference has already been submitted.' : 'A payment has already been submitted for this registration.');
    }
    console.error('pay: could not save payment:', ins.error.code, ins.error.message);
    return fail('Could not save your payment details. Please try again.');
  }

  await db.from('applications').update({ payment_status: 'pending', updated_at: new Date().toISOString() }).eq('id', app.id);
  const ev = await db.from('application_events').insert({ application_id: app.id, actor: 'applicant', action: 'Payment reference submitted', detail: `${formatINR(amount)} · ref ${reference}` });
  if (ev.error) console.error('pay: could not write history:', ev.error.code, ev.error.message);

  revalidatePath(`/pay/${token}`);
  revalidatePath(`/admin/applications/${app.id}`);
  return { ok: true, message: 'Thank you. Your payment details have been received.' };
}
