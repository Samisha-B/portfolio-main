import { notFound } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import ApplicationActions, { NotesForm } from '@/components/admin/ApplicationActions';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseServer } from '@/lib/supabaseServer';
import { ANSWER_LABELS, PAYMENT_LABELS, STATUS_LABELS, formatDate } from '@/lib/adminLabels';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const show = (v: unknown) => (Array.isArray(v) ? v.join(', ') : v === true ? 'Yes' : v === false ? 'No' : String(v ?? ''));

type Event = { id: number; created_at: string; actor: string; action: string; detail: string | null };

export default async function ApplicationDetail({ params }: { params: { id: string } }) {
  const admin = await requireAdmin();
  if (!UUID.test(params.id)) notFound();

  const db = supabaseServer();
  const { data: app } = await db.from('applications').select('*').eq('id', params.id).maybeSingle();
  if (!app) notFound();

  // History is optional: if migration 0003 has not been run yet, this simply shows nothing.
  const ev = await db.from('application_events').select('id,created_at,actor,action,detail').eq('application_id', params.id).order('created_at', { ascending: false });
  const events = (ev.data || []) as Event[];

  const answers = (app.answers || {}) as Record<string, unknown>;
  const rows = ANSWER_LABELS.filter(([k]) => answers[k] !== undefined && show(answers[k]).trim() !== '');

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
