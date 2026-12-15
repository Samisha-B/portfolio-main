'use server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/supabaseAuth';
import { supabaseServer } from '@/lib/supabaseServer';

export type SlotState = { ok: boolean; message: string };

const STATUSES = ['available', 'booked', 'in_progress', 'completed'];

const fail = (message: string): SlotState => ({ ok: false, message });
const clean = (fd: FormData, k: string, max: number) => String(fd.get(k) || '').trim().slice(0, max);
const okUrl = (v: string) => v === '' || /^https?:\/\/\S+$/i.test(v);
const okLink = (v: string) => v === '' || /^(\/[^\s]*|https?:\/\/\S+)$/i.test(v);

// Checks, at save time, whether a website allows itself to be shown inside another page.
// Returns a plain-language problem, or null when embedding looks possible.
async function embedProblem(url: string): Promise<string | null> {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return 'The website address is not valid.';
  }
  if (u.protocol !== 'https:') return 'The live preview needs an https:// address.';
  const h = u.hostname.toLowerCase();
  if (h === 'localhost' || h.endsWith('.local') || /^[\d.]+$/.test(h) || h.includes(':')) {
    return 'Use a public website address, not a local or IP address.';
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(u.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: ctrl.signal,
      cache: 'no-store',
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; SangfroidPreviewCheck)' },
    });
    res.body?.cancel().catch(() => {});
    if (res.status === 404 || res.status >= 500) return `That website answered with an error (${res.status}). Check the address.`;

    const xfo = (res.headers.get('x-frame-options') || '').toLowerCase();
    if (xfo.includes('deny') || xfo.includes('sameorigin')) {
      return 'That website does not allow itself to be shown inside another page (X-Frame-Options). Use a still preview image instead, or ask the site owner to allow embedding.';
    }
    const csp = res.headers.get('content-security-policy') || '';
    const m = csp.match(/frame-ancestors([^;]*)/i);
    if (m) {
      const sources = m[1].trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (!sources.includes('*') && !sources.includes('https:')) {
        return 'That website restricts where it can be embedded (Content-Security-Policy). Use a still preview image instead, or ask the site owner to allow embedding.';
      }
    }
    return null;
  } catch {
    return 'Could not reach that website to check it. Check the address and try again.';
  } finally {
    clearTimeout(timer);
  }
}

// Server actions are public endpoints, so the admin check runs first, every time.
export async function saveSlot(_prev: SlotState, fd: FormData): Promise<SlotState> {
  await requireAdmin();

  const id = Number(fd.get('id'));
  if (![1, 2, 3].includes(id)) return fail('Invalid slot.');
  const status = String(fd.get('status') || '');
  if (!STATUSES.includes(status)) return fail('Choose a valid status.');

  const client_name = clean(fd, 'client_name', 150);
  const category = clean(fd, 'category', 120);
  const site_url = clean(fd, 'site_url', 300);
  const preview_image = clean(fd, 'preview_image', 300);
  const preview_mode = String(fd.get('preview_mode') || '') === 'live' ? 'live' : 'image';
  const description = clean(fd, 'description', 800);
  const review_quote = clean(fd, 'review_quote', 1000);
  const review_author = clean(fd, 'review_author', 150);
  const case_study_href = clean(fd, 'case_study_href', 300);
  const services = clean(fd, 'services', 500).split(',').map((s) => s.trim()).filter(Boolean).slice(0, 8);
  const public_visible = fd.get('public_visible') === 'on';

  if (!okUrl(site_url)) return fail('Website must start with http:// or https://.');
  if (!okLink(preview_image)) return fail('Preview image must be a path like /images/client.jpg or an https:// address.');
  if (!okLink(case_study_href)) return fail('Case study link must be a path like /work/name or an https:// address.');
  if (public_visible && status !== 'completed') return fail('Only a completed slot can be shown publicly.');
  if (public_visible && !client_name) return fail('Add the client name before making the slot public.');
  if (preview_mode === 'live') {
    if (!site_url) return fail('Add the website address before choosing the live preview.');
    const problem = await embedProblem(site_url);
    if (problem) return fail(problem);
  }

  const db = supabaseServer();
  const { data: slot } = await db.from('slots').select('id,application_id').eq('id', id).maybeSingle();
  if (!slot) return fail('Slot not found.');
  if (slot.application_id && status === 'available') {
    return fail('This slot is assigned to an application, so it cannot be set back to Available here.');
  }

  const res = await db
    .from('slots')
    .update({ status, public_visible, client_name, category, site_url, preview_image, preview_mode, description, services, review_quote, review_author, case_study_href, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (res.error) {
    console.error('admin: slot save failed:', res.error.code, res.error.message);
    return fail('Could not save the slot. If this is new, run migration 0006 in Supabase first.');
  }

  revalidatePath('/');
  revalidatePath('/apply');
  revalidatePath('/admin/slots');
  return { ok: true, message: `Slot 0${id} saved. The public site updates within about a minute.` };
}
