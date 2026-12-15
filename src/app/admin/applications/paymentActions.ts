'use server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseServer } from '@/lib/supabaseServer';
import { formatINR } from '@/lib/pricingContent';

export type PaymentState = { ok: boolean; message: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const fail = (message: string): PaymentState => ({ ok: false, message });

// A person confirms the payment against the bank or UPI statement. Nothing is marked paid automatically.
export async function paymentAction(_prev: PaymentState, fd: FormData): Promise<PaymentState> {
  const admin = await requireAdmin();
  const id = String(fd.get('id') || '');
  const paymentId = String(fd.get('paymentId') || '');
  const intent = String(fd.get('intent') || '');
  const note = String(fd.get('note') || '').trim().slice(0, 300);
  if (!UUID.test(id) || !UUID.test(paymentId)) return fail('Invalid request.');
  if (intent !== 'verify' && intent !== 'reject') return fail('Unknown action.');

  const db = supabaseServer();
  const { data: pay } = await db.from('payments').select('id,status,amount_paise,reference').eq('id', paymentId).eq('application_id', id).maybeSingle();
  if (!pay) return fail('Payment not found.');
  if (pay.status !== 'submitted') return fail('This payment has already been handled.');

  const now = new Date().toISOString();
  const log = async (action: string, detail: string) => {
    const res = await db.from('application_events').insert({ application_id: id, actor: admin.email, action, detail });
    if (res.error) console.error('admin: could not write history:', res.error.code, res.error.message);
  };
  const summary = `${formatINR(Number(pay.amount_paise))} · ref ${pay.reference}`;

  if (intent === 'verify') {
    const r = await db.from('payments').update({ status: 'verified', verified_by: admin.email, verified_at: now, updated_at: now }).eq('id', paymentId).eq('status', 'submitted').select('id');
    if (r.error || !r.data || r.data.length === 0) return fail('This payment changed while you were working. Refresh and try again.');
    const a = await db.from('applications').update({ payment_status: 'paid', status: 'registered', updated_at: now }).eq('id', id).in('status', ['awaiting_payment', 'awaiting_registration', 'approved']);
    if (a.error) console.error('admin: could not update application after verify:', a.error.code, a.error.message);
    await log('Payment verified. Status: Registered', summary);
  } else {
    const r = await db.from('payments').update({ status: 'rejected', note, verified_by: admin.email, verified_at: now, updated_at: now }).eq('id', paymentId).eq('status', 'submitted').select('id');
    if (r.error || !r.data || r.data.length === 0) return fail('This payment changed while you were working. Refresh and try again.');
    await db.from('applications').update({ payment_status: 'failed', updated_at: now }).eq('id', id);
    await log('Payment rejected', note ? `${summary} · ${note}` : summary);
  }

  revalidatePath(`/admin/applications/${id}`);
  revalidatePath('/admin');
  return { ok: true, message: intent === 'verify' ? 'Payment confirmed. The application is now Registered.' : 'Payment rejected. The client can submit a new reference.' };
}
