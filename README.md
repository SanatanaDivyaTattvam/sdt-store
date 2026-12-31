# SDT Store — సనాతన దివ్య తత్త్వం (Sanatana Divya Tattvam)

Bilingual (`తెలుగు + EN` | `తెలుగు` | `EN`) static e-commerce storefront built with Next.js (App Router), TypeScript, Tailwind CSS, Tholu Bommalata animated puppet banners, and a ₹0/month Cloudflare Pages / GitHub Pages + Supabase Free Tier architecture.

## Live URLs
- **Cloudflare Pages:** `https://sdtstore.pages.dev/`
- **GitHub Pages:** `https://sanatanadivyatattvam.github.io/sdt-store/`

## 1-Minute Supabase Google OAuth Setup (`/admin`)
The `/admin` portal is strictly locked to **`sanatanadivyatattvam@gmail.com`** via both `AdminGuard.tsx` (client route guard) and Supabase Row-Level Security (`auth.jwt() ->> 'email' = 'sanatanadivyatattvam@gmail.com'` in `supabase/schema.sql`).

1. Run `supabase/schema.sql` in your Supabase **SQL Editor** (creates `store_settings`, `products`, `orders`, `coupons`, `reviews`, `bulk_inquiries` and enforces RLS).
2. In Supabase **Authentication → Providers → Google**, enable Google OAuth with your Google Cloud OAuth Client ID & Secret.
3. In Supabase **Authentication → URL Configuration → Redirect URLs**, add:
   - `https://sdtstore.pages.dev/admin`
   - `https://sanatanadivyatattvam.github.io/sdt-store/admin`
   - `http://localhost:3001/admin`
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Cloudflare Pages / GitHub Actions environment variables.

## Local Development & Static Builds
```bash
npm run dev
# Cloudflare Pages static export (root /)
CF_PAGES=1 npm run build
# GitHub Pages static export (/sdt-store)
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/sdt-store npm run build
```
