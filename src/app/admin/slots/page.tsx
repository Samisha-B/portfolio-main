import AdminShell from '@/components/admin/AdminShell';
import SlotForm, { type SlotRow } from '@/components/admin/SlotForm';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseConfigured, supabaseServer } from '@/lib/supabaseServer';

export const dynamic = 'force-dynamic';

export default async function SlotsPage() {
  const admin = await requireAdmin();
  if (!supabaseConfigured()) {
    return <AdminShell email={admin.email} title='Homepage slots'><p className='text-peach/80'>Supabase is not configured on the server.</p></AdminShell>;
  }

  const db = supabaseServer();
  const { data, error } = await db.from('slots').select('*').order('id');
  const slots = (data || []) as (SlotRow & { application_id: string | null })[];

  const ids = slots.map((s) => s.application_id).filter((v): v is string => Boolean(v));
  const names: Record<string, string> = {};
  if (ids.length) {
    const apps = await db.from('applications').select('id,business_name').in('id', ids);
    (apps.data || []).forEach((a) => { names[a.id] = a.business_name; });
  }

  return (
    <AdminShell email={admin.email} title='Homepage slots'>
      <p className='max-w-2xl text-peach/75'>These three cards appear in the "Our first three" section. The offer on the home page closes automatically when no slot is Available. Client details show publicly only when a slot is Completed and the public box is ticked. Use only details the client has approved.</p>
      {error && <p role='alert' className='mt-6 text-sm text-bloom'>⚠ Could not load the slots.</p>}
      <div className='mt-8 grid gap-8'>
        {slots.map((s) => (
          <SlotForm key={s.id} slot={s} assignedTo={s.application_id ? { id: s.application_id, name: names[s.application_id] || 'Application' } : null} />
        ))}
      </div>
    </AdminShell>
  );
}
