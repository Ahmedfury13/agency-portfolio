# Dental Web Studio — Websites That Help Dental Clinics Grow

Premium mini-agency portfolio for a dental clinic website development service. Public website + live demos + WhatsApp enquiry flow + secure admin dashboard, all database-driven.

> **Stack note:** Implemented on Next.js (App Router) + PostgreSQL via Drizzle ORM — the production runtime for this project — which maps 1:1 to the requested Supabase architecture: PostgreSQL tables, role-based authorization (RLS policies included in `supabase/migrations/001_init.sql` for direct Supabase use), authenticated admin, and image uploads (served from `public/uploads`, swappable for Supabase Storage buckets `portfolio-images`, `service-images`, `testimonial-images`, `website-assets`).

## Pages
- `/` Home — hero, trust, services, featured demos, why us, process, custom pricing section, testimonials, enquiry form, FAQ, final CTA
- `/about` · `/services` · `/portfolio` · `/pricing` · `/contact`
- `/demo/pearl` · `/demo/smilecraft` · `/demo/aurora` — three visually distinct live clinic demos (open in new tab)
- `/admin/login` · `/admin` — secure dashboard (Dashboard, Portfolio, Services, Pricing, Enquiries, Testimonials, Settings, Logout). No admin links appear on the public site.

## Pricing (no fixed prices)
There are no fixed prices, price ranges or predefined packages anywhere on the site, and the `pricing_packages` table has been removed (`supabase/migrations/002_custom_pricing.sql`). Instead, the Home and `/pricing` pages render **"Custom Pricing Based on Your Requirements"** with the tailored-pricing message, editable quotation factors and a **Request a Custom Quote** button that opens WhatsApp (`917708092666`) with a prefilled message. Heading, message, note, factors and button label are editable in Admin → **Manage Pricing**.

## WhatsApp
Default number **917708092666** (configurable in Admin → Website Settings). Enquiry submit: validates → saves to DB → opens `https://wa.me/917708092666?text=<encodeURIComponent(message)>` in a new tab. Failures show an error and never fake success. Floating WhatsApp button on every public page.

## Setup
1. `cp .env.example .env` and set `DATABASE_URL` (Supabase: Dashboard → Settings → Database → connection URI; or local Postgres).
2. `npm install`
3. `npx drizzle-kit push` (or run `supabase/migrations/001_init.sql` in the Supabase SQL Editor).
4. `npm run dev` — the initial database content and admin account are bootstrapped on the first admin sign-in.

## Admin account
Created automatically from env on first run: `ADMIN_EMAIL` / `ADMIN_PASSWORD` (defaults `admin@dentalwebstudio.in` / `Admin@12345` — **change in production**). Passwords are scrypt-hashed; sessions are httpOnly cookies; every admin API re-checks `profiles.role = 'admin'` server-side. There is no hardcoded frontend password and no public access to enquiries or admin notes.

## Supabase setup (if hosting DB on Supabase)
1. Create project → SQL Editor → run `supabase/migrations/001_init.sql` (tables, indexes, RLS, storage bucket notes).
2. Storage → create public buckets `portfolio-images` and `testimonial-images`. Public access lets the website display uploaded images; only authenticated admins can upload through the app.
3. In Project Settings → API, copy the Project URL to `SUPABASE_URL` and the `service_role` key to `SUPABASE_SERVICE_ROLE_KEY`. These are server-only variables; never prefix the service role key with `NEXT_PUBLIC_` or expose it in browser code.
4. Put the Supabase **Transaction pooler** connection string (port `6543`) in `DATABASE_URL`. The app uses a small per-instance PostgreSQL pool and unnamed queries for transaction-pooler compatibility. Set the database and storage variables in local `.env.local` and in Vercel → Project Settings → Environment Variables, then redeploy.

## Deploy to Vercel
1. Push to GitHub (`git init && git add . && git commit -m "Dental Web Studio" && git remote add origin <repo> && git push -u origin main`) — `.gitignore` already excludes `.env`.
2. Import repo in Vercel, set env vars `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
3. Deploy. `vercel.json` + Next.js routing keep `/admin` and all routes working on refresh.

## Environment variables
See `.env.example`. Missing `DATABASE_URL` fails fast with a clear error.
