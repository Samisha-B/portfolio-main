import { slots as fallback, type Slot, type SlotStatus } from './slotsContent';
import { supabaseConfigured, supabaseServer } from './supabaseServer';

// Reads live slot status from Supabase (server-side only). Falls back to the values in
// slotsContent.ts when Supabase is not configured or the read fails.

type Row = {
  id: number;
  status: string;
  client_name: string | null;
  category: string | null;
  site_url: string | null;
  preview_image: string | null;
  preview_mode?: string | null;
  description: string | null;
  services: string[] | null;
  review_quote: string | null;
  review_author: string | null;
  case_study_href: string | null;
};

const STATUSES: string[] = ['available', 'booked', 'in_progress', 'completed'];

export async function getSlots(): Promise<Slot[]> {
  if (!supabaseConfigured()) return fallback;
  try {
    const { data, error } = await supabaseServer().from('public_slots').select('*').order('id');
    if (error || !data) return fallback;
    const rows = data as Row[];
    const ids = rows.map((r) => r.id).sort().join(',');
    if (ids !== '1,2,3' || rows.some((r) => !STATUSES.includes(r.status))) return fallback;
    return rows.map((r) => ({
      id: r.id as 1 | 2 | 3,
      status: r.status as SlotStatus,
      clientName: r.client_name ?? '',
      category: r.category ?? '',
      siteUrl: r.site_url ?? '',
      previewImage: r.preview_image ?? '',
      previewMode: r.preview_mode === 'live' ? ('live' as const) : ('image' as const),
      description: r.description ?? '',
      services: r.services ?? [],
      review: { quote: r.review_quote ?? '', author: r.review_author ?? '' },
      caseStudyHref: r.case_study_href ?? '',
    }));
  } catch {
    return fallback;
  }
}
