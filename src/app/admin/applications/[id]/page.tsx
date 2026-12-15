import { notFound } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseServer } from '@/lib/supabaseServer';
import { ANSWER_LABELS, PAYMENT_LABELS, STATUS_LABELS, formatDate } from '@/lib/adminLabels';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const show = (v: unknown) => (Array.isArray(v) ? v.join(', ') : v === true ? 'Yes' : v === false ? 'No' : String(v ?? ''));

export default async function ApplicationDetail({ params }: { params: { id: string } }) {
  const admin = await requireAdmin();
  if (!UUID.test(params.id)) notFound();

  const { data: app } = await supabaseServer().from('applications').select('*').eq('id', params.id).maybeSingle();
  if (!app) notFound();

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

      <h2 className='mt-10 font-display text-2xl font-light tracking-tightest'>Questionnaire answers</h2>
      <dl className='mt-4 border-t border-peach/15'>
        {rows.map(([k, label]) => (
          <div key={k} className='grid gap-1 border-b border-peach/10 py-3 md:grid-cols-12 md:gap-6'>
            <dt className='text-[11px] uppercase tracking-[0.22em] text-dusty md:col-span-3'>{label}</dt>
            <dd className='whitespace-pre-wrap break-words text-base text-peach/90 md:col-span-9'>{k === 'consentedAt' ? formatDate(String(answers[k])) : show(answers[k])}</dd>
          </div>
        ))}
      </dl>

      {app.internal_notes && (
        <>
          <h2 className='mt-10 font-display text-2xl font-light tracking-tightest'>Internal notes</h2>
          <p className='mt-3 whitespace-pre-wrap text-peach/80'>{app.internal_notes}</p>
        </>
      )}
    </AdminShell>
  );
}
