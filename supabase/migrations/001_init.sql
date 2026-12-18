-- Dental Web Studio — PostgreSQL schema (run in Supabase SQL Editor or psql)
-- Security model: Row Level Security is enabled on every table. Public (anon)
-- access is read-only for *active* public content + INSERT-only for enquiries.
-- All writes & enquiry reads require an authenticated user whose profiles.role='admin'.
-- In the bundled Next.js app the same rules are enforced server-side (Drizzle +
-- session auth + role check); these policies protect direct Supabase access too.

create table if not exists profiles (
  id serial primary key, email text not null unique, password_hash text not null,
  role text not null default 'admin' check (role in ('admin','user')), created_at timestamptz not null default now());
create table if not exists sessions (
  id serial primary key, token text not null unique, user_id int not null references profiles(id) on delete cascade,
  expires_at timestamptz not null, created_at timestamptz not null default now());
create table if not exists website_settings (
  id serial primary key, setting_key text not null unique, setting_value text not null default '', updated_at timestamptz not null default now());
create table if not exists portfolio_demos (
  id serial primary key, title text not null, slug text not null default '', description text not null default '',
  preview_image text not null default '', live_url text not null default '', design_category text not null default 'Premium',
  palette text not null default '', display_order int not null default 0, is_featured boolean not null default false,
  is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists services (
  id serial primary key, title text not null, description text not null default '', icon text not null default 'Globe',
  display_order int not null default 0, is_active boolean not null default true, created_at timestamptz not null default now());
create table if not exists enquiries (
  id serial primary key, doctor_name text not null, clinic_name text not null, phone text not null, email text not null default '',
  location text not null default '', requirement text not null default 'New Website', additional_message text not null default '',
  status text not null default 'New' check (status in ('New','Contacted','Follow-up','Converted','Closed')),
  admin_notes text not null default '', created_at timestamptz not null default now());
create table if not exists testimonials (
  id serial primary key, client_name text not null, clinic_name text not null default '', testimonial text not null default '',
  profile_image text not null default '', rating int not null default 5 check (rating between 1 and 5),
  is_active boolean not null default true, created_at timestamptz not null default now());
create index if not exists idx_demos_active_order on portfolio_demos(is_active, display_order);
create index if not exists idx_services_active_order on services(is_active, display_order);
create index if not exists idx_enquiries_status_date on enquiries(status, created_at desc);
create index if not exists idx_sessions_token on sessions(token);

-- ── Row Level Security ──────────────────────────────────────────────────────
alter table profiles enable row level security;
alter table sessions enable row level security;
alter table website_settings enable row level security;
alter table portfolio_demos enable row level security;
alter table services enable row level security;
alter table enquiries enable row level security;
alter table testimonials enable row level security;

create or replace function public.is_admin() returns boolean language sql stable security definer as
$$ select exists (select 1 from profiles p where p.id::text = auth.uid()::text and p.role = 'admin') $$;

-- Public read of active content only
create policy "public read active demos" on portfolio_demos for select using (is_active = true);
create policy "public read active services" on services for select using (is_active = true);
create policy "public read settings" on website_settings for select using (true);
create policy "public read active testimonials" on testimonials for select using (is_active = true);
-- Public may ONLY submit enquiries (never read them or admin_notes)
create policy "public insert enquiries" on enquiries for insert with check (status = 'New' and admin_notes = '');
-- Admins (role-checked in DB, not just authenticated) can do everything else
create policy "admin manage demos" on portfolio_demos for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage services" on services for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage settings" on website_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage testimonials" on testimonials for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manage enquiries" on enquiries for all using (public.is_admin()) with check (public.is_admin());
create policy "admin read profiles" on profiles for select using (public.is_admin());
-- Prevent users from escalating their own role
create policy "no self role change" on profiles for update using (false);

-- ── Storage buckets (Supabase Dashboard → Storage, or SQL below) ────────────
-- insert into storage.buckets (id, name, public) values
--   ('portfolio-images','portfolio-images',true), ('service-images','service-images',true),
--   ('testimonial-images','testimonial-images',true), ('website-assets','website-assets',true)
-- on conflict (id) do nothing;
-- Public read; uploads/updates/deletes restricted to admins via storage policies on storage.objects.