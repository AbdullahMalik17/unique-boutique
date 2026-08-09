# Deployment Guide (Vercel & Production)

## Vercel Deployment

1. **Connect Repository**: Import `AbdullahMalik17/unique-boutique` into Vercel.
2. **Framework Preset**: Select `Next.js`.
3. **Environment Variables**:
   Configure in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL`
   - `GEMINI_API_KEY_1`
   - `OPENAI_API_KEY` (Optional)
   - `ADMIN_SECRET_KEY`
4. **Build Command**: `npm run build`
5. **Output**: `.next`

## Verification Checklist
- Run `npm run check` before deploying.
- Run `npm run test:ai` to ensure agent evaluation suite passes.
- Verify `sitemap.xml` and `robots.txt` endpoints on production domain.
