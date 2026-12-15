'use server';
import { redirect } from 'next/navigation';
import { adminEmails, authConfigured, supabaseAuthClient } from '@/lib/supabaseAuth';

export type LoginState = { error: string };

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!authConfigured()) return { error: 'Admin sign-in is not configured yet.' };
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');
  if (!email || !password) return { error: 'Enter your email and password.' };

  const supabase = supabaseAuthClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !adminEmails().includes(email)) {
    if (!error) await supabase.auth.signOut();
    return { error: 'Those details did not work.' };
  }
  redirect('/admin');
}

export async function signOut() {
  await supabaseAuthClient().auth.signOut();
  redirect('/admin/login');
}
