import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// Admin sign-in uses Supabase Auth with a cookie session. Two checks protect every admin page:
// 1) the visitor is signed in (verified with Supabase, not just read from a cookie), and
// 2) their email is on the ADMIN_EMAILS allowlist.

const authUrl = () => process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const authKey = () => process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const adminEmails = () =>
  (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

export const authConfigured = () => Boolean(authUrl() && authKey() && adminEmails().length > 0);

type CookieToSet = { name: string; value: string; options: CookieOptions };

export function supabaseAuthClient() {
  const store = cookies();
  return createServerClient(authUrl()!, authKey()!, {
    cookies: {
      getAll() {
        return store.getAll();
      },
      setAll(list: CookieToSet[]) {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options as never));
        } catch {
          // Called from a Server Component: the middleware refreshes the session instead.
        }
      },
    },
  });
}

export async function getAdmin(): Promise<{ email: string } | null> {
  if (!authConfigured()) return null;
  const { data } = await supabaseAuthClient().auth.getUser();
  const email = data.user?.email?.toLowerCase();
  if (!email || !adminEmails().includes(email)) return null;
  return { email };
}

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect('/admin/login');
  return admin;
}
