'use server';
import { randomBytes } from 'crypto';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseServer } from '@/lib/supabaseServer';
import { buildQuote, type QuoteLineInput } from '@/lib/pricing';
import { formatINR } from '@/lib/pricingContent';
import { STATUS_LABELS } from '@/lib/adminLabels';

export type QuotePreview = {
  lines: { label: string; qty: number; totalPaise: number; cadence: string; discounted: boolean }[];
  oneTimeSubtotalPaise: number;
  firstThreeDiscountPaise: number;
  womenLedBenefitPaise: number;
  registrationFeePaise: number;
  oneTimeTotalPaise: number;
  advancePercent: number;
  advancePaise: number;
  monthlyTotalPaise: number;
};
export type QuoteState = { ok: boolean; message: string; preview?: QuotePreview };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const QUOTABLE = ['approved', 'awaiting_registration', 'awaiting_payment'];
const fail = (message: string): QuoteState => ({ ok: false, message });

function parseLines(raw: string): QuoteLineInput[] | null {
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr) || arr.length > 30) return null;
    return arr.map((x) => ({
      itemId: typeof x.itemId === 'string' ? x.itemId : undefined,
      label: typeof x.label === 'string' ? x.label : undefined,
      unitPaise: Number.isInteger(x.unitPaise) ? x.unitPaise : undefined,
      cadence: x.cadence === 'monthly' ? 'monthly' : 'one_time',
      qty: Number.isFinite(x.qty) ? x.qty : 1,
      discountEligible: typeof x.discountEligible === 'boolean' ? x.discountEligible : undefined,
    }));
  } catch {
    return null;
  }
}

// Server actions are public endpoints, so the admin check runs first, every time.
export async function quoteAction(_prev: QuoteState, fd: FormData): Promise<QuoteState> {
  const admin = await requireAdmin();
  const id = String(fd.get('id') || '');
  const intent = String(fd.get('intent') || '');
  if (!UUID.test(id)) return fail('Invalid application.');
  if (intent !== 'preview' && intent !== 'save') return fail('Unknown action.');
  const lines = parseLines(String(fd.get('lines') || '[]'));
  if (!lines) return fail('The quote lines could not be read.');

  const db = supabaseServer();
  const { data: app } = await db.from('applications').select('id,status,slot_id,women_led,pay_token').eq('id', id).maybeSingle();
  if (!app) return fail('Application not found.');
  if (!QUOTABLE.includes(app.status)) return fail('Approve the application before creating a quote.');

  const result = buildQuote({ lines, firstThreeSlot: Boolean(app.slot_id), womenLed: Boolean(app.women_led) });
  if (!result.ok) return fail(result.error);
  const q = result.quote;
  const preview: QuotePreview = {
    lines: q.lines.map((l) => ({ label: l.label, qty: l.qty, totalPaise: l.totalPaise, cadence: l.cadence, discounted: l.discountEligible })),
    oneTimeSubtotalPaise: q.oneTimeSubtotalPaise,
    firstThreeDiscountPaise: q.firstThreeDiscountPaise,
    womenLedBenefitPaise: q.womenLedBenefitPaise,
    registrationFeePaise: q.registrationFeePaise,
    oneTimeTotalPaise: q.oneTimeTotalPaise,
    advancePercent: q.advancePercent,
    advancePaise: q.advancePaise,
    monthlyTotalPaise: q.monthlyTotalPaise,
  };
  if (intent === 'preview') return { ok: true, message: 'Preview only. Nothing has been saved.', preview };

  if (q.advancePaise <= 0) return fail('The quote needs at least one one-time fee so there is an advance to collect. Monthly-only quotes are not supported yet.');
  const live = await db.from('payments').select('id').eq('application_id', id).in('status', ['submitted', 'verified']).limit(1);
  if (live.data && live.data.length > 0) return fail('A payment has already been submitted, so the quote is locked.');

  const now = new Date().toISOString();
  const token = app.pay_token || randomBytes(24).toString('base64url');
  const res = await db
    .from('applications')
    .update({ quote: q, quote_created_at: now, pay_token: token, status: 'awaiting_payment', updated_at: now })
    .eq('id', id)
    .eq('status', app.status)
    .select('id');
  if (res.error || !res.data || res.data.length === 0) {
    if (res.error) console.error('admin: quote save failed:', res.error.code, res.error.message);
    return fail('Could not save the quote. Refresh and try again.');
  }

  const log = await db.from('application_events').insert({
    application_id: id,
    actor: admin.email,
    action: app.status === 'awaiting_payment' ? 'Quote updated' : `Quote saved. Status: ${STATUS_LABELS[app.status]} to ${STATUS_LABELS.awaiting_payment}`,
    detail: `Advance ${formatINR(q.advancePaise)} of ${formatINR(q.oneTimeTotalPaise)}`,
  });
  if (log.error) console.error('admin: could not write history:', log.error.code, log.error.message);

  revalidatePath(`/admin/applications/${id}`);
  revalidatePath('/admin');
  return { ok: true, message: 'Quote saved. The payment link is shown above.', preview };
}
