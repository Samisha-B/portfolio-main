import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import PayForm from '@/components/PayForm';
import { TextLink } from '@/components/ui';
import { supabaseConfigured, supabaseServer } from '@/lib/supabaseServer';
import { publicQuoteView, type Quote } from '@/lib/pricing';
import { formatINR } from '@/lib/pricingContent';
import { payLinkExpiry } from '@/lib/commercialTerms';
import { formatDate } from '@/lib/adminLabels';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Registration payment', robots: { index: false, follow: false } };

const TOKEN = /^[A-Za-z0-9_-]{20,64}$/;
const row = 'flex justify-between gap-6 border-b border-blush/15 py-3 text-sm';

export default async function PayPage({ params }: { params: { token: string } }) {
  if (!TOKEN.test(params.token) || !supabaseConfigured()) notFound();

  const db = supabaseServer();
  const { data: app } = await db.from('applications').select('id,business_name,status,quote,quote_created_at').eq('pay_token', params.token).maybeSingle();
  if (!app || !app.quote) notFound();

  // An expired link shows nothing about the quote.
  const expiry = payLinkExpiry(app.quote_created_at);
  if (app.status === 'awaiting_payment' && expiry && expiry.getTime() < Date.now()) {
    return (
      <SiteShell>
        <PageHero eyebrow='Registration' title='This link has expired.' intro='For your security, payment links stop working after a short time.' />
        <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
          <p className='max-w-xl text-blush/75'>Please get in touch and we will send you a new one.</p>
          <div className='mt-6'><TextLink href='/contact'>Contact us</TextLink></div>
        </section>
      </SiteShell>
    );
  }

  const { data: pays } = await db.from('payments').select('status,reference,created_at,amount_paise').eq('application_id', app.id).order('created_at', { ascending: false }).limit(1);
  const latest = pays && pays[0];
  const q = publicQuoteView(app.quote as Quote);
  const active = app.status === 'awaiting_payment' || app.status === 'registered';
  const suggestedRupees = String(q.advancePaise / 100);

  const upiId = process.env.PAYMENT_UPI_ID;
  const payee = process.env.PAYMENT_PAYEE_NAME;

  return (
    <SiteShell>
      <PageHero eyebrow='Registration' title='Your fee summary.' intro={`Prepared for ${app.business_name}. Review it, then pay your deposit by UPI.`} />
      <section data-theme='dark' className='bg-plum px-6 pb-24 text-blush md:px-16 md:pb-40'>
        <div className='max-w-2xl'>
          <dl className='border-t border-blush/15'>
            {q.lines.map((l, i) => (
              <div key={i} className={row}><dt>{l.qty > 1 ? `${l.qty} × ` : ''}{l.label}</dt><dd>{formatINR(l.totalPaise)}{l.cadence === 'monthly' ? '/month' : ''}</dd></div>
            ))}
            {q.firstThreeDiscountPaise > 0 && <div className={row}><dt>Launch offer discount</dt><dd>-{formatINR(q.firstThreeDiscountPaise)}</dd></div>}
            {q.additionalBenefitApplied && <div className={row}><dt>Additional eligibility benefit applied</dt><dd>Included</dd></div>}
            <div className={row}><dt>Registration fee</dt><dd>{q.registrationWaived ? 'Waived' : formatINR(q.registrationFeePaise)}</dd></div>
            <div className={`${row} font-medium`}><dt>One-time total</dt><dd>{formatINR(q.oneTimeTotalPaise)}</dd></div>
            {q.monthlyTotalPaise > 0 && <div className={row}><dt>Monthly services (terms agreed separately)</dt><dd>{formatINR(q.monthlyTotalPaise)}/month</dd></div>}
            {q.monthlyTotalPaise > 0 && <div className={row}><dt>Package total (one-time plus first month)</dt><dd>{formatINR(q.oneTimeTotalPaise + q.monthlyTotalPaise)}</dd></div>}
            <div className={`${row} font-medium`}><dt>Suggested deposit ({q.advancePercent}% of the package)</dt><dd>{formatINR(q.advancePaise)}</dd></div>
          </dl>
          <p className='mt-4 text-sm text-blush/60'>The balance follows the agreed project milestones. GST is additional, where applicable.</p>
        </div>

        <div className='mt-14 max-w-2xl border-t border-blush/20 pt-10'>
          {!active ? (
            <>
              <h2 className='font-display text-3xl font-light tracking-tightest'>This payment link is not active.</h2>
              <p className='mt-4 text-blush/70'>Please get in touch and we will help.</p>
              <div className='mt-6'><TextLink href='/contact'>Contact us</TextLink></div>
            </>
          ) : latest?.status === 'verified' ? (
            <>
              <h2 className='font-display text-3xl font-light tracking-tightest'>Payment confirmed.</h2>
              <p className='mt-4 text-blush/75'>We have received your deposit of {formatINR(Number(latest.amount_paise))} (reference {latest.reference}) and your registration is complete. We will be in touch about the next steps.</p>
            </>
          ) : latest?.status === 'submitted' ? (
            <>
              <h2 className='font-display text-3xl font-light tracking-tightest'>Payment submitted. We are checking it.</h2>
              <p className='mt-4 text-blush/75'>We received your details ({formatINR(Number(latest.amount_paise))}, reference {latest.reference}) on {formatDate(latest.created_at)}. Your registration is confirmed only once we have matched it with our records. This page will update then.</p>
            </>
          ) : (
            <>
              <h2 className='font-display text-3xl font-light tracking-tightest'>Pay your deposit by UPI.</h2>
              {latest?.status === 'rejected' && <p role='alert' className='mt-4 text-sm text-bloom'>We could not match your last payment reference. Please check it and submit again, or contact us.</p>}
              <ol className='mt-6 list-decimal pl-5 text-blush/80'>
                <li className='py-1'>Scan the QR code with any UPI app.</li>
                <li className='py-1'>A deposit of {formatINR(q.advancePaise)} ({q.advancePercent}% of the package) is suggested. Pay the amount you have agreed with us.</li>
                <li className='py-1'>After paying, enter the amount you paid and the transaction reference below.</li>
              </ol>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src='/payment/upi-qr.png' alt='UPI QR code for your deposit' width={256} height={256} className='mt-6 h-64 w-64 bg-white p-3' />
              {(payee || upiId) && (
                <p className='mt-4 text-sm text-blush/70'>{payee ? `Payee: ${payee}` : ''}{payee && upiId ? ' · ' : ''}{upiId ? `UPI ID: ${upiId}` : ''}</p>
              )}
              <PayForm token={params.token} suggestedRupees={suggestedRupees} />
            </>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
