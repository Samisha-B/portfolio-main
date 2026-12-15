import { NextResponse } from 'next/server';
import { createHash } from 'crypto';
import { Resend } from 'resend';
import { brand } from '@/brand.config';
import { applicationSchema } from '@/lib/applicationSchema';
import { supabaseConfigured, supabaseServer } from '@/lib/supabaseServer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;
const SAVE_ERROR = 'Could not save your application. Please try again.';

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (body && typeof body === 'object' && (body as Record<string, unknown>).company) {
    return NextResponse.json({ ok: true });
  }

  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please check the highlighted answers.', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const d = parsed.data;

  if (!supabaseConfigured()) {
    console.error('apply: SUPABASE_URL or SUPABASE_SECRET_KEY is missing.');
    return NextResponse.json({ error: 'Applications are not open yet. Please try again soon.' }, { status: 503 });
  }
  const db = supabaseServer();

  // Duplicate protection: the same email cannot submit again within ten minutes.
  const since = new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString();
  const dup = await db.from('applications').select('id', { head: true, count: 'exact' }).eq('email', d.email).gte('created_at', since);
  if (dup.error) {
    console.error('apply: duplicate check failed:', dup.error.code, dup.error.message);
    return NextResponse.json({ error: SAVE_ERROR }, { status: 500 });
  }
  if ((dup.count ?? 0) > 0) {
    return NextResponse.json({ error: 'We already received an application from this email a moment ago.' }, { status: 429 });
  }

  const open = await db.from('slots').select('id', { head: true, count: 'exact' }).eq('status', 'available');
  if (open.error) {
    console.error('apply: slot check failed:', open.error.code, open.error.message);
    return NextResponse.json({ error: SAVE_ERROR }, { status: 500 });
  }
  const offerOpen = (open.count ?? 0) > 0;

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim();
  const ipHash = ip ? createHash('sha256').update(`${process.env.APPLICATION_HASH_SALT || ''}${ip}`).digest('hex') : null;

  const { company: _company, consentPrivacy: _a, confirmAccurate: _b, agreeTerms: _c, ...answers } = d;
  void _company; void _a; void _b; void _c;

  const inserted = await db
    .from('applications')
    .insert({
      offer_open_at_submit: offerOpen,
      full_name: d.fullName,
      email: d.email,
      phone: d.phone,
      business_name: d.businessName,
      women_led: d.womenLed === 'yes',
      services: d.services,
      answers: { ...answers, consentedAt: new Date().toISOString() },
      ip_hash: ipHash,
    })
    .select('id')
    .single();

  // Only report success once the database confirms the row exists.
  if (inserted.error || !inserted.data) {
    console.error('apply: insert failed:', inserted.error?.code, inserted.error?.message);
    return NextResponse.json({ error: SAVE_ERROR }, { status: 500 });
  }
  const reference = inserted.data.id.slice(0, 8).toUpperCase();

  // Email is best-effort: the application is already safely stored.
  let notified = false;
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from = `${brand.name} <${process.env.RESEND_FROM || 'onboarding@resend.dev'}>`;
  if (key && to) {
    const resend = new Resend(key);
    const lines = [
      `Reference: ${reference}`,
      `Offer open at submission: ${offerOpen ? 'yes' : 'no'}`,
      `Women-led: ${d.womenLed}${d.womenLed === 'yes' ? ` (${d.womenLedInfo})` : ''}`,
      '',
      `${d.fullName} <${d.email}> | ${d.phone} | ${d.role}`,
      `${d.businessName} | ${d.industry} | ${d.location}`,
      `Services: ${d.services.join(', ')}${d.otherService ? ` (${d.otherService})` : ''}`,
      `Budget: ${d.budget} | Timeline: ${d.launchTimeline}`,
      '',
      'Full answers are in the applications table.',
    ];
    const sent = await resend.emails.send({ from, to, replyTo: d.email, subject: `New application: ${d.businessName} (${reference})`, text: lines.join('\n') });
    notified = !sent.error;
    if (sent.error) console.error('Application notification failed', sent.error);

    // Acknowledgement to the applicant only when a verified sender is configured.
    if (process.env.RESEND_FROM) {
      const ack = await resend.emails.send({
        from,
        to: d.email,
        subject: `We received your application (${reference})`,
        text: `Hi ${d.fullName},\n\nThank you for applying to work with ${brand.name}. Your reference is ${reference}.\n\nWe review every application and will be in touch about next steps. Submitting an application does not guarantee a place.\n\n${brand.name}`,
      });
      if (ack.error) console.error('Applicant acknowledgement failed', ack.error);
    }
  }

  return NextResponse.json({ ok: true, reference, notified });
}
