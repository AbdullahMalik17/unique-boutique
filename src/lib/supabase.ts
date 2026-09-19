import { createClient } from '@supabase/supabase-js';

const cleanEnv = (val?: string): string => (val || '').trim().replace(/^["']|["']$/g, '');

const supabaseUrl = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
const supabaseAnonKey = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
const supabaseServiceRoleKey = cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY);

if (!supabaseUrl || !supabaseAnonKey) {
  if (typeof window === 'undefined') {
    console.warn('[Supabase] Public credentials missing. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env file.');
  }
}

// Public client (uses anon key, restricted by RLS)
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Flag indicating whether true service role key is configured and valid
export const isServiceRoleConfigured = Boolean(
  supabaseUrl &&
  supabaseServiceRoleKey &&
  supabaseServiceRoleKey.length > 20 &&
  !supabaseServiceRoleKey.includes('placeholder') &&
  !supabaseServiceRoleKey.includes('your-service-role-key')
);

if (!isServiceRoleConfigured && typeof window === 'undefined') {
  console.warn(
    '[Supabase Admin] SUPABASE_SERVICE_ROLE_KEY is not defined. Admin client is falling back to anon key. Server-side writes will be subject to Row Level Security (RLS) policies unless configured in Vercel/production.'
  );
}

// Server-side admin client using service role key (bypasses RLS for secure backend API routes)
// Falls back to anon key if service role key is not yet configured
export const supabaseAdmin = supabaseUrl && (supabaseServiceRoleKey || supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseServiceRoleKey || supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

