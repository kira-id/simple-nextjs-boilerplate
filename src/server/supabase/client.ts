import 'server-only';
import { createClient } from '@supabase/supabase-js';

// Server-side Supabase client (uses anon key). RLS must allow desired ops.
export function getSupabaseServer() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;
  if (!url || !key) {
    throw new Error(
      'Supabase env vars missing: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY',
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

