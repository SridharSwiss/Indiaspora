-- Apna Market: free listings for community micro-businesses (home food, handyman, drivers, tutors…)
create table if not exists public.market_listings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending','live','rejected','expired')),
  name text not null,
  category text not null default 'other',
  tagline text,
  description text,
  services text[] not null default '{}',
  city text,
  areas text,
  languages text[] not null default '{}',
  price_note text,
  whatsapp text,
  phone text,
  email text,
  website text,
  image_url text,
  raw_input text,
  submitter_email text,
  consent boolean not null default false,
  permits_confirmed boolean not null default false,
  source text not null default 'form' check (source in ('form','whatsapp','admin')),
  ai_model text,
  approved_at timestamptz,
  expires_at timestamptz,
  flag_count integer not null default 0
);
create index if not exists market_listings_status_idx on public.market_listings (status, expires_at);
alter table public.market_listings enable row level security;
-- Visitors may read live, unexpired listings only; all writes go through server routes with the service role.
drop policy if exists "market live listings are public" on public.market_listings;
create policy "market live listings are public" on public.market_listings
  for select to anon, authenticated using (status = 'live' and (expires_at is null or expires_at > now()));
-- Raw input, submitter email and moderation fields stay server-side
revoke select on public.market_listings from anon, authenticated;
grant select (id, created_at, status, name, category, tagline, description, services, city, areas, languages, price_note, whatsapp, phone, email, website, image_url, approved_at, expires_at)
  on public.market_listings to anon, authenticated;
