import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseConfigured, supabaseServer } from '@/lib/supabaseServer';
import { APPLICATION_STATUSES, PAYMENT_LABELS, SLOT_LABELS, STATUS_LABELS, formatDate } from '@/lib/adminLabels';

export const dynamic = 'force-dynamic';

type Row = {
  id: string;
  created_at: string;
  status: string;
  payment_status: string;
  full_name: string;
  business_name: string;
  email: string;
  women_led: boolean;
  services: string[];
  slot_id: number | null;
  offer_open_at_submit: boolean;
};

export default async function AdminHome({ searchParams }: { searchParams: { status?: string } }) {
  const admin = await requireAdmin();
  const filter = (APPLICATION_STATUSES as readonly string[]).includes(searchParams.status || '') ? searchParams.status : undefined;

  if (!supabaseConfigured()) {
    return <AdminShell email={admin.email} title='Applications'><p className='text-peach/80'>Supabase is not configured on the server.</p></AdminShell>;
  }

  const db = supabaseServer();
  let query = db
    .from('applications')
    .select('id,created_at,status,payment_status,full_name,business_name,email,women_led,services,slot_id,offer_open_at_submit')
    .order('created_at', { ascending: false })
    .limit(200);
  if (filter) query = query.eq('status', filter);
  const [apps, slots] = await Promise.all([query, db.from('slots').select('id,status,application_id').order('id')]);
  const rows = (apps.data || []) as Row[];

  return (
    <AdminShell email={admin.email} title='Applications'>
      <section aria-label='Launch slots'>
        <p className='text-[11px] uppercase tracking-[0.22em] text-dusty'>Launch slots</p>
        <ul className='mt-3 flex flex-wrap gap-3'>
          {(slots.data || []).map((s) => (
            <li key={s.id} className='border border-peach/25 px-4 py-2 text-sm'>
              <span className='font-serif italic text-bloom'>0{s.id}</span> · {SLOT_LABELS[s.status] || s.status}
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label='Filter by status' className='mt-10 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.18em]'>
        <Link href='/admin' className={`border px-3 py-1 ${!filter ? 'border-orchid bg-royal/30' : 'border-peach/25'}`}>All</Link>
        {APPLICATION_STATUSES.map((s) => (
          <Link key={s} href={`/admin?status=${s}`} className={`border px-3 py-1 ${filter === s ? 'border-orchid bg-royal/30' : 'border-peach/25'}`}>{STATUS_LABELS[s]}</Link>
        ))}
      </nav>

      {apps.error && <p role='alert' className='mt-6 text-sm text-bloom'>⚠ Could not load applications.</p>}

      <div className='mt-6 overflow-x-auto'>
        <table className='w-full min-w-[820px] text-left text-sm'>
          <thead>
            <tr className='border-b border-peach/20 text-[11px] uppercase tracking-[0.18em] text-dusty'>
              <th className='py-3 pr-4 font-normal'>Received</th>
              <th className='py-3 pr-4 font-normal'>Business</th>
              <th className='py-3 pr-4 font-normal'>Services</th>
              <th className='py-3 pr-4 font-normal'>Status</th>
              <th className='py-3 pr-4 font-normal'>Payment</th>
              <th className='py-3 pr-4 font-normal'>Flags</th>
              <th className='py-3 font-normal'><span className='sr-only'>Open</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className='border-b border-peach/10 align-top'>
                <td className='py-4 pr-4 text-peach/70'>{formatDate(r.created_at)}</td>
                <td className='py-4 pr-4'><span className='block'>{r.business_name}</span><span className='block text-peach/60'>{r.full_name} · {r.email}</span></td>
                <td className='py-4 pr-4 text-peach/80'>{r.services.join(', ')}</td>
                <td className='py-4 pr-4'>{STATUS_LABELS[r.status] || r.status}{r.slot_id ? ` · slot 0${r.slot_id}` : ''}</td>
                <td className='py-4 pr-4'>{PAYMENT_LABELS[r.payment_status] || r.payment_status}</td>
                <td className='py-4 pr-4 text-[11px] uppercase tracking-[0.14em]'>
                  {r.women_led && <span className='mr-2 border border-orchid/60 px-2 py-0.5 text-orchid'>Women-led</span>}
                  {!r.offer_open_at_submit && <span className='border border-peach/30 px-2 py-0.5 text-peach/70'>Offer closed</span>}
                </td>
                <td className='py-4'><Link href={`/admin/applications/${r.id}`} className='link-u text-[11px] uppercase tracking-[0.18em]'>Open</Link></td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={7} className='py-10 text-peach/60'>No applications{filter ? ' with this status' : ' yet'}.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
