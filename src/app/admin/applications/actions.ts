'use server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseServer } from '@/lib/supabaseServer';
import { STATUS_LABELS } from '@/lib/adminLabels';

export type ActionState = { ok: boolean; message: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const INTENT_STATUS: Record<string, string> = {
  review: 'under_review',
  approve: 'approved',
  reject: 'rejected',
  payment: 'awaiting_payment',
  registered: 'registered',
};

// Allowed status moves. Slot assignment (approved to awaiting_registration) happens only through claim_slot.
const NEXT: Record<string, string[]> = {
  new: ['under_review', 'approved', 'rejected'],
  under_review: ['approved', 'rejected'],
  approved: ['rejected'],
  awaiting_registration: ['awaiting_payment'],
  awaiting_payment: ['registered'],
  registered: [],
  rejected: ['under_review'],
};

const fail = (message: string): ActionState => ({ ok: false, message });
const done = (message: string): ActionState => ({ ok: true, message });

// Server actions are public endpoints, so the admin check runs first, every time.
export async function applicationAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = String(fd.get('id') || '');
  const intent = String(fd.get('intent') || '');
  if (!UUID.test(id)) return fail('Invalid application.');

  const db = supabaseServer();
  const { data: app, error } = await db.from('applications').select('id,status,slot_id').eq('id', id).maybeSingle();
  if (error || !app) return fail('Application not found.');

  const log = async (action: string, detail = '') => {
    const res = await db.from('application_events').insert({ application_id: id, actor: admin.email, action, detail });
    if (res.error) console.error('admin: could not write history:', res.error.code, res.error.message);
  };
  const refresh = () => {
    revalidatePath(`/admin/applications/${id}`);
    revalidatePath('/admin');
    revalidatePath('/');
    revalidatePath('/apply');
  };

  if (intent === 'note') {
    const notes = String(fd.get('notes') || '').slice(0, 4000);
    const res = await db.from('applications').update({ internal_notes: notes, updated_at: new Date().toISOString() }).eq('id', id);
    if (res.error) {
      console.error('admin: note save failed:', res.error.code, res.error.message);
      return fail('Could not save the notes.');
    }
    await log('Notes updated');
    refresh();
    return done('Notes saved.');
  }

  if (intent === 'assign') {
    if (app.status !== 'approved') return fail('Approve the application before assigning a slot.');
    const res = await db.rpc('claim_slot', { p_application_id: id });
    if (res.error) {
      console.error('admin: claim_slot failed:', res.error.code, res.error.message);
      return fail('Could not assign a slot.');
    }
    if (res.data === null) return fail('All three launch slots are already taken, so no slot was assigned.');
    await log('Slot assigned', `Slot 0${res.data}`);
    refresh();
    return done(`Slot 0${res.data} assigned. Status is now Awaiting registration.`);
  }

  const target = INTENT_STATUS[intent];
  if (!target) return fail('Unknown action.');
  if (!NEXT[app.status]?.includes(target)) {
    return fail(`Cannot move from ${STATUS_LABELS[app.status] || app.status} to ${STATUS_LABELS[target]}.`);
  }
  if (target === 'rejected' && app.slot_id) return fail('This application holds a slot. Releasing slots is not available yet.');

  // The status check in the update stops two admins from overwriting each other.
  const res = await db
    .from('applications')
    .update({ status: target, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('status', app.status)
    .select('id');
  if (res.error || !res.data || res.data.length === 0) {
    return fail('This application changed while you were working. Refresh and try again.');
  }
  await log(`Status: ${STATUS_LABELS[app.status]} to ${STATUS_LABELS[target]}`);
  refresh();
  return done(`Status is now ${STATUS_LABELS[target]}.`);
}
