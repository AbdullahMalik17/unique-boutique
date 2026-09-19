# Deployment Guide (Vercel & Production)

## Vercel Deployment

1. **Connect Repository**: Import `AbdullahMalik17/unique-boutique` into Vercel.
2. **Framework Preset**: Select `Next.js`.
3. **Environment Variables**:
   Configure in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL` (Supabase Project URL)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase Public Anon Key)
   - `SUPABASE_SERVICE_ROLE_KEY` (Supabase Secret Service Role Key - REQUIRED for server-side operations to bypass RLS)
   - `OPENROUTER_API_KEY` (Required for AI consultant replies)
   - `OPENROUTER_MODEL` (Optional, defaults to `google/gemini-2.0-flash-001`)
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.vercel.app`)
   - `ADMIN_SECRET_KEY` (Random secret key for admin endpoints)
   - `GEMINI_API_KEY` or `GEMINI_API_KEY_1` (Optional backup)
   - `OPENAI_API_KEY` (Optional backup)
4. **Database Setup**:
   Execute `docs/supabase-rls-setup.sql` in Supabase SQL Editor to configure tables and public insert policies for `contact_messages` and `orders`.
5. **Build Command**: `npm run build`
6. **Output**: `.next`

## Verification Checklist
- Run `npm run check` before deploying.
- Run `npm run test:ai` to ensure agent evaluation suite passes.
- Verify `sitemap.xml` and `robots.txt` endpoints on production domain.
