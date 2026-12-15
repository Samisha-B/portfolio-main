'use client';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { applicationSchema, needsBrandQuestions, needsWebsiteQuestions, SERVICE_OPTIONS, TIMELINE_OPTIONS, YEARS_OPTIONS } from '@/lib/applicationSchema';

type Values = Record<string, string | string[] | boolean>;
type Errors = Record<string, string>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const STORAGE_KEY = 'sf-application-v1';
const SECRET_KEYS = ['consentPrivacy', 'confirmAccurate', 'agreeTerms'];

const initial: Values = {
  fullName: '', email: '', phone: '', role: '',
  businessName: '', industry: '', location: '', website: '', social: '', yearsOperating: '', operationalStatus: '',
  womenLed: '', womenLedInfo: '',
  services: [], otherService: '',
  currentNeeds: '', biggestChallenge: '', wantToBuild: '', targetAudience: '', brandAssets: '', contentReady: '', inspiration: '', features: '',
  budget: '', startDate: '', launchTimeline: '', additionalInfo: '',
  consentPrivacy: false, confirmAccurate: false, agreeTerms: false,
};

const STEPS = [
  { title: 'About you', fields: ['fullName', 'email', 'phone', 'role'] },
  { title: 'Your business', fields: ['businessName', 'industry', 'location', 'website', 'social', 'yearsOperating', 'operationalStatus'] },
  { title: 'Ownership', fields: ['womenLed', 'womenLedInfo'] },
  { title: 'What you need', fields: ['services', 'otherService'] },
  { title: 'Your project', fields: ['currentNeeds', 'biggestChallenge', 'wantToBuild', 'targetAudience', 'brandAssets', 'contentReady', 'inspiration', 'features'] },
  { title: 'Budget and timeline', fields: ['budget', 'startDate', 'launchTimeline', 'additionalInfo'] },
  { title: 'Review and submit', fields: ['consentPrivacy', 'confirmAccurate', 'agreeTerms'] },
];

const str = (v: unknown) => (typeof v === 'string' ? v : '');
const list = (v: unknown) => (Array.isArray(v) ? (v as string[]) : []);
const YPN = [{ value: 'yes', label: 'Yes' }, { value: 'partly', label: 'Partly' }, { value: 'no', label: 'No' }];

function payload(v: Values, company = '') {
  const services = list(v.services);
  const out: Record<string, unknown> = { ...v, company };
  if (!needsBrandQuestions(services) || !v.brandAssets) delete out.brandAssets;
  if (!needsWebsiteQuestions(services) || !v.contentReady) delete out.contentReady;
  if (v.womenLed !== 'yes') out.womenLedInfo = '';
  if (!services.includes('Other')) out.otherService = '';
  return out;
}

function validate(fields: string[], v: Values): Errors {
  const out: Errors = {};
  const res = applicationSchema.safeParse(payload(v));
  if (!res.success) {
    for (const i of res.error.issues) {
      const k = String(i.path[0]);
      if (fields.includes(k) && !out[k]) out[k] = i.message;
    }
  }
  const services = list(v.services);
  if (fields.includes('womenLedInfo') && v.womenLed === 'yes' && str(v.womenLedInfo).trim().length < 10) out.womenLedInfo = 'Briefly tell us how the business is women-led.';
  if (fields.includes('otherService') && services.includes('Other') && str(v.otherService).trim().length < 3) out.otherService = 'Tell us what else you need.';
  if (fields.includes('contentReady') && needsWebsiteQuestions(services) && !v.contentReady) out.contentReady = 'Choose one option.';
  if (fields.includes('brandAssets') && needsBrandQuestions(services) && !v.brandAssets) out.brandAssets = 'Choose one option.';
  return out;
}

const inputCls = 'mt-2 block w-full border border-peach/30 bg-ink/40 px-4 py-3 text-base text-peach placeholder:text-peach/40 focus:border-orchid focus:outline-none focus-visible:ring-2 focus-visible:ring-orchid';

function Field({ label, name, error, hint, children }: { label: string; name: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className='block text-[11px] uppercase tracking-[0.22em] text-dusty'>{label}</label>
      {hint && <p className='mt-1 text-sm text-peach/60'>{hint}</p>}
      {children}
      {error && <p id={`${name}-err`} className='mt-2 text-sm text-bloom'>⚠ {error}</p>}
    </div>
  );
}

function Choice({ name, legend, options, value, onChange, error, hint }: { name: string; legend: string; options: { value: string; label: string }[]; value: string; onChange: (v: string) => void; error?: string; hint?: string }) {
  return (
    <fieldset aria-describedby={error ? `${name}-err` : undefined}>
      <legend className='text-[11px] uppercase tracking-[0.22em] text-dusty'>{legend}</legend>
      {hint && <p className='mt-1 text-sm text-peach/60'>{hint}</p>}
      <div className='mt-3 flex flex-wrap gap-3'>
        {options.map((o) => (
          <label key={o.value} className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-base ${value === o.value ? 'border-orchid bg-royal/30' : 'border-peach/30'}`}>
            <input type='radio' name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className='h-4 w-4 accent-orchid' />
            {o.label}
          </label>
        ))}
      </div>
      {error && <p id={`${name}-err`} className='mt-2 text-sm text-bloom'>⚠ {error}</p>}
    </fieldset>
  );
}

export default function ApplicationForm({ offerOpen }: { offerOpen: boolean }) {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [reference, setReference] = useState('');
  const [hp, setHp] = useState('');
  const [loaded, setLoaded] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { values?: Values; step?: number };
        if (saved.values) setValues({ ...initial, ...saved.values });
        if (typeof saved.step === 'number') setStep(Math.min(Math.max(saved.step, 0), STEPS.length - 1));
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded || status === 'success') return;
    const toSave: Values = { ...values };
    SECRET_KEYS.forEach((k) => delete toSave[k]);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ values: toSave, step })); } catch {}
  }, [values, step, loaded, status]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    head.current?.focus();
    head.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [step, status]);

  const set = (k: string, v: string | string[] | boolean) => {
    setValues((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => { const n = { ...p }; delete n[k]; return n; });
  };
  const bind = (k: string) => ({
    id: k, name: k, value: str(values[k]),
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${k}-err` : undefined,
  });

  const services = list(values.services);
  const toggleService = (s: string) => set('services', services.includes(s) ? services.filter((x) => x !== s) : [...services, s]);

  const goFirstError = (errs: Errors) => {
    const idx = STEPS.findIndex((s) => s.fields.some((f) => errs[f]));
    if (idx >= 0) setStep(idx);
  };

  const next = () => {
    const errs = validate(STEPS[step].fields, values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => { setErrors({}); setStep((s) => Math.max(s - 1, 0)); };

  async function submit() {
    if (status === 'submitting') return;
    const errs = validate(STEPS.flatMap((s) => s.fields), values);
    if (Object.keys(errs).length) { setErrors(errs); goFirstError(errs); return; }
    setStatus('submitting');
    setServerError('');
    try {
      const res = await fetch('/api/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload(values, hp)) });
      const data = await res.json().catch(() => ({} as Record<string, unknown>));
      if (res.ok && data.ok) {
        try { localStorage.removeItem(STORAGE_KEY); } catch {}
        setReference(typeof data.reference === 'string' ? data.reference : '');
        setStatus('success');
        return;
      }
      if (res.status === 422 && data.fieldErrors) {
        const fe: Errors = {};
        for (const [k, v] of Object.entries(data.fieldErrors as Record<string, string[]>)) fe[k] = v[0];
        setErrors(fe);
        goFirstError(fe);
      }
      setServerError(typeof data.error === 'string' ? data.error : 'Something went wrong. Your answers are saved. Please try again.');
      setStatus('error');
    } catch {
      setServerError('We could not reach the server. Your answers are saved. Please check your connection and try again.');
      setStatus('error');
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step === STEPS.length - 1) void submit();
    else next();
  };

  if (status === 'success') {
    return (
      <div className='border-t border-peach/20 py-14 md:py-20'>
        <h2 ref={head} tabIndex={-1} className='font-display text-4xl font-light uppercase leading-tight tracking-tightest outline-none md:text-[4vw]'>Application received.</h2>
        {reference && <p className='mt-4 text-[11px] uppercase tracking-[0.22em] text-dusty'>Your reference: <span className='text-peach'>{reference}</span></p>}
        <ol className='mt-10 max-w-xl'>
          {[
            'We read your application and review the details you shared.',
            'We get in touch to discuss next steps. Submitting an application does not guarantee a place.',
            'If we move forward together, we will explain registration and show a clear breakdown of fees before any payment.',
          ].map((t, i) => (
            <li key={t} className='flex gap-6 border-t border-peach/15 py-4'>
              <span className='font-serif italic text-bloom'>0{i + 1}</span>
              <span className='text-lg text-peach/85'>{t}</span>
            </li>
          ))}
        </ol>
        <div className='mt-10'><Link href='/' className='btn btn-accent'>Back to home<span aria-hidden className='arr'>→</span></Link></div>
      </div>
    );
  }

  const errCount = Object.keys(errors).length;
  const last = step === STEPS.length - 1;

  const summary: [string, string, number][] = [
    ['Name', str(values.fullName), 0], ['Email', str(values.email), 0], ['Phone', str(values.phone), 0], ['Role', str(values.role), 0],
    ['Business', str(values.businessName), 1], ['Industry', str(values.industry), 1], ['Location', str(values.location), 1],
    ['Website', str(values.website) || 'None', 1], ['Social', str(values.social) || 'None', 1],
    ['Operating for', str(values.yearsOperating), 1], ['Status', values.operationalStatus === 'launching_soon' ? 'Launching soon' : values.operationalStatus ? 'Operational' : '', 1],
    ['Women-led', values.womenLed === 'yes' ? 'Yes' : values.womenLed === 'no' ? 'No' : '', 2],
    ['Services', services.join(', ') + (str(values.otherService) ? ` (${str(values.otherService)})` : ''), 3],
    ['Needs help with', str(values.currentNeeds), 4], ['Biggest challenge', str(values.biggestChallenge), 4], ['Wants to build', str(values.wantToBuild), 4], ['Target audience', str(values.targetAudience), 4],
    ['Budget', str(values.budget), 5], ['Start date', str(values.startDate) || 'Flexible', 5], ['Launch timeline', str(values.launchTimeline), 5],
  ];

  return (
    <form onSubmit={onSubmit} noValidate className='border-t border-peach/20 pt-10 md:pt-14'>
      <ol aria-label='Progress' className='flex gap-1'>
        {STEPS.map((s, i) => (
          <li key={s.title} aria-current={i === step ? 'step' : undefined} className={`h-1 flex-1 ${i <= step ? 'bg-orchid' : 'bg-peach/20'}`}><span className='sr-only'>{s.title}</span></li>
        ))}
      </ol>
      <p className='mt-4 text-[11px] uppercase tracking-[0.22em] text-dusty'>Step {step + 1} of {STEPS.length}</p>
      <h2 ref={head} tabIndex={-1} className='mt-2 font-display text-3xl font-light tracking-tightest outline-none md:text-[2.6vw]'>{STEPS[step].title}</h2>

      {!offerOpen && (
        <p className='mt-6 max-w-xl border-l border-bloom pl-4 text-sm text-peach/80'>All three launch-offer spots are currently claimed. You can still apply to work with us, but the introductory offer will not apply.</p>
      )}
      {errCount > 0 && <p role='alert' className='mt-6 text-sm text-bloom'>⚠ Please check the {errCount === 1 ? 'highlighted answer' : `${errCount} highlighted answers`} before continuing.</p>}
      {status === 'error' && serverError && <p role='alert' className='mt-6 border border-bloom/60 p-4 text-sm text-peach'>{serverError}</p>}

      <div className='mt-8 grid max-w-2xl gap-7'>
        <div aria-hidden style={{ position: 'absolute', left: '-9999px' }}>
          <label>Company<input tabIndex={-1} autoComplete='off' name='company' value={hp} onChange={(e) => setHp(e.target.value)} /></label>
        </div>

        {step === 0 && (<>
          <Field label='Full name' name='fullName' error={errors.fullName}><input {...bind('fullName')} autoComplete='name' className={inputCls} /></Field>
          <Field label='Email address' name='email' error={errors.email}><input {...bind('email')} type='email' autoComplete='email' className={inputCls} /></Field>
          <Field label='Phone / WhatsApp number' name='phone' error={errors.phone}><input {...bind('phone')} type='tel' autoComplete='tel' className={inputCls} /></Field>
          <Field label='Your role in the business' name='role' error={errors.role}><input {...bind('role')} placeholder='Founder, owner, manager...' className={inputCls} /></Field>
        </>)}

        {step === 1 && (<>
          <Field label='Business or brand name' name='businessName' error={errors.businessName}><input {...bind('businessName')} autoComplete='organization' className={inputCls} /></Field>
          <Field label='Industry or category' name='industry' error={errors.industry}><input {...bind('industry')} className={inputCls} /></Field>
          <Field label='Business location' name='location' error={errors.location}><input {...bind('location')} placeholder='City, country' className={inputCls} /></Field>
          <Field label='Business website (optional)' name='website' error={errors.website}><input {...bind('website')} inputMode='url' placeholder='yourbusiness.com' className={inputCls} /></Field>
          <Field label='Instagram / social media links (optional)' name='social' error={errors.social}><textarea {...bind('social')} rows={2} className={inputCls} /></Field>
          <div>
            <label htmlFor='yearsOperating' className='block text-[11px] uppercase tracking-[0.22em] text-dusty'>How long has the business been operating?</label>
            <select {...bind('yearsOperating')} className={inputCls}>
              <option value=''>Choose one</option>
              {YEARS_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {errors.yearsOperating && <p id='yearsOperating-err' className='mt-2 text-sm text-bloom'>⚠ {errors.yearsOperating}</p>}
          </div>
          <Choice name='operationalStatus' legend='Is the business operational or launching soon?' value={str(values.operationalStatus)} onChange={(v) => set('operationalStatus', v)} error={errors.operationalStatus}
            options={[{ value: 'operational', label: 'Currently operational' }, { value: 'launching_soon', label: 'Launching soon' }]} />
        </>)}

        {step === 2 && (<>
          <Choice name='womenLed' legend='Is your business women-led?' hint='We ask so we can check eligibility for an additional benefit. Your answer is kept private.' value={str(values.womenLed)} onChange={(v) => set('womenLed', v)} error={errors.womenLed}
            options={[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]} />
          {values.womenLed === 'yes' && (
            <Field label='How is the business women-led?' name='womenLedInfo' hint='For example, ownership or leadership. Share only what is needed.' error={errors.womenLedInfo}>
              <textarea {...bind('womenLedInfo')} rows={3} className={inputCls} />
            </Field>
          )}
        </>)}

        {step === 3 && (<>
          <fieldset aria-describedby={errors.services ? 'services-err' : undefined}>
            <legend className='text-[11px] uppercase tracking-[0.22em] text-dusty'>What do you need? Choose all that apply.</legend>
            <div className='mt-3 grid gap-3 sm:grid-cols-2'>
              {SERVICE_OPTIONS.map((o) => (
                <label key={o} className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-base ${services.includes(o) ? 'border-orchid bg-royal/30' : 'border-peach/30'}`}>
                  <input type='checkbox' checked={services.includes(o)} onChange={() => toggleService(o)} className='h-4 w-4 accent-orchid' />
                  {o}
                </label>
              ))}
            </div>
            {errors.services && <p id='services-err' className='mt-2 text-sm text-bloom'>⚠ {errors.services}</p>}
          </fieldset>
          {services.includes('Other') && <Field label='What else do you need?' name='otherService' error={errors.otherService}><input {...bind('otherService')} className={inputCls} /></Field>}
        </>)}

        {step === 4 && (<>
          <Field label='What does your business currently need help with?' name='currentNeeds' error={errors.currentNeeds}><textarea {...bind('currentNeeds')} rows={4} className={inputCls} /></Field>
          <Field label='What is the biggest challenge you are facing digitally?' name='biggestChallenge' error={errors.biggestChallenge}><textarea {...bind('biggestChallenge')} rows={4} className={inputCls} /></Field>
          <Field label='What would you like us to build or improve?' name='wantToBuild' error={errors.wantToBuild}><textarea {...bind('wantToBuild')} rows={4} className={inputCls} /></Field>
          <Field label='Who is your target audience?' name='targetAudience' error={errors.targetAudience}><textarea {...bind('targetAudience')} rows={3} className={inputCls} /></Field>
          {needsBrandQuestions(services) && <Choice name='brandAssets' legend='Do you have existing brand assets?' hint='For example a logo, colours or fonts.' value={str(values.brandAssets)} onChange={(v) => set('brandAssets', v)} error={errors.brandAssets} options={YPN} />}
          {needsWebsiteQuestions(services) && <Choice name='contentReady' legend='Do you have website content and images ready?' value={str(values.contentReady)} onChange={(v) => set('contentReady', v)} error={errors.contentReady} options={YPN} />}
          <Field label='Websites you admire (optional)' name='inspiration' error={errors.inspiration}><textarea {...bind('inspiration')} rows={2} className={inputCls} /></Field>
          {(needsWebsiteQuestions(services) || services.includes('AI & Business Automation')) && (
            <Field label='Features or integrations you need (optional)' name='features' error={errors.features}><textarea {...bind('features')} rows={3} className={inputCls} /></Field>
          )}
        </>)}

        {step === 5 && (<>
          <Field label='Expected project budget' name='budget' hint='Tell us in your own words. A range or a figure both work.' error={errors.budget}><input {...bind('budget')} className={inputCls} /></Field>
          <Field label='Preferred start date (optional)' name='startDate' error={errors.startDate}><input {...bind('startDate')} type='date' className={inputCls} /></Field>
          <div>
            <label htmlFor='launchTimeline' className='block text-[11px] uppercase tracking-[0.22em] text-dusty'>Desired launch timeline</label>
            <select {...bind('launchTimeline')} className={inputCls}>
              <option value=''>Choose one</option>
              {TIMELINE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {errors.launchTimeline && <p id='launchTimeline-err' className='mt-2 text-sm text-bloom'>⚠ {errors.launchTimeline}</p>}
          </div>
          <Field label='Anything else we should know? (optional)' name='additionalInfo' error={errors.additionalInfo}><textarea {...bind('additionalInfo')} rows={4} className={inputCls} /></Field>
        </>)}

        {step === 6 && (<>
          <dl className='border-t border-peach/15'>
            {summary.map(([k, v, s]) => (
              <div key={k} className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-peach/10 py-3'>
                <dt className='w-40 shrink-0 text-[11px] uppercase tracking-[0.22em] text-dusty'>{k}</dt>
                <dd className='min-w-0 flex-1 break-words text-base text-peach/90'>{v || '—'}</dd>
                <button type='button' onClick={() => setStep(s)} className='link-u text-[11px] uppercase tracking-[0.22em]'>Edit<span className='sr-only'> {k}</span></button>
              </div>
            ))}
          </dl>
          <div className='grid gap-4'>
            {([
              ['consentPrivacy', <>I have read the <Link href='/privacy' target='_blank' className='link-u'>privacy policy</Link> and consent to my information being used to review my application.</>],
              ['confirmAccurate', <>I confirm the information I have given is accurate.</>],
              ['agreeTerms', <>I agree to the applicable <Link href='/terms' target='_blank' className='link-u'>application and registration terms</Link>.</>],
            ] as [string, ReactNode][]).map(([k, label]) => (
              <div key={k}>
                <label className='flex cursor-pointer items-start gap-3 text-base text-peach/85'>
                  <input type='checkbox' checked={values[k] === true} onChange={(e) => set(k, e.target.checked)} aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `${k}-err` : undefined} className='mt-1 h-4 w-4 shrink-0 accent-orchid' />
                  <span>{label}</span>
                </label>
                {errors[k] && <p id={`${k}-err`} className='mt-2 text-sm text-bloom'>⚠ {errors[k]}</p>}
              </div>
            ))}
          </div>
        </>)}
      </div>

      <div className='mt-12 flex flex-wrap items-center gap-x-8 gap-y-4'>
        {step > 0 && <button type='button' onClick={back} disabled={status === 'submitting'} className='link-u text-[11px] uppercase tracking-[0.22em]'>Back</button>}
        {last ? (
          <button type='submit' disabled={status === 'submitting'} className='btn btn-accent disabled:opacity-60'>
            {status === 'submitting' ? 'Submitting...' : status === 'error' ? 'Try again' : 'Submit application'}
            <span aria-hidden className='arr'>→</span>
          </button>
        ) : (
          <button type='submit' className='btn btn-accent'>Continue<span aria-hidden className='arr'>→</span></button>
        )}
        <span aria-live='polite' className='sr-only'>{status === 'submitting' ? 'Submitting your application' : ''}</span>
      </div>
      <p className='mt-6 text-sm text-peach/50'>Your answers are saved in this browser while you fill in the form.</p>
    </form>
  );
}
