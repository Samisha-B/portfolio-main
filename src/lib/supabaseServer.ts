import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Server-only Supabase client using the secret key (sb_secret_...). The legacy service_role key
// also works if SUPABASE_SERVICE_ROLE_KEY is set instead. Import this only from route handlers or
// server components, never from a 'use client' file. The key must never be exposed to the browser.
let cached: SupabaseClient | null = null;

const secretKey = () => process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && secretKey());
}

export function supabaseServer(): SupabaseClient {
  if (cached) return cached;
  const url = process.env.SUPABASE_URL;
  const key = secretKey();
  if (!url || !key) throw new Error('Supabase is not configured.');
  cached = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return cached;
}
