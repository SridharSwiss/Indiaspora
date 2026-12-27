-- Sponsor campaigns and their anonymous daily counters. No visitor, IP, device or cookie data is stored in the counters.
create table if not exists public.sponsor_campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,59}$'),
  sponsor text not null check (char_length(sponsor) between 2 and 80),
  sponsor_slug text not null check (sponsor_slug ~ '^[a-z0-9][a-z0-9-]{1,39}$'),
  name text not null check (char_length(name) between 2 and 120),
  destination_url text not null check (destination_url like 'https://%'),
  image_url text,
  texts jsonb not null default '{}',
  placements text[] not null default '{}',
  starts_on date not null,
  ends_on date not null,
  status text not null default 'draft' check (status in ('draft','active','paused')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_on >= starts_on)
);
create index if not exists sponsor_campaigns_sponsor_idx on public.sponsor_campaigns (sponsor_slug, starts_on desc);
create table if not exists public.sponsor_stats_daily (
  campaign_id uuid not null references public.sponsor_campaigns(id) on delete cascade,
  day date not null,
  kind text not null check (kind in ('impression','click','open')),
  placement text not null,
  path text not null default '',
  locale text not null default 'en',
  count bigint not null default 0,
  primary key (campaign_id, day, kind, placement, path, locale)
);
create table if not exists public.page_stats_daily (
  day date not null, path text not null, views bigint not null default 0, primary key (day, path)
);
alter table public.email_campaigns add column if not exists sponsor_campaign_id uuid references public.sponsor_campaigns(id) on delete set null;
alter table public.sponsor_campaigns enable row level security;
alter table public.sponsor_stats_daily enable row level security;
alter table public.page_stats_daily enable row level security;
revoke all on public.sponsor_campaigns, public.sponsor_stats_daily, public.page_stats_daily from anon, authenticated;
grant all on public.sponsor_campaigns, public.sponsor_stats_daily, public.page_stats_daily to service_role;

create or replace function public.bump_sponsor_stat(p_campaign uuid, p_kind text, p_placement text, p_path text, p_locale text) returns void language sql security definer set search_path = public as $$
  insert into public.sponsor_stats_daily(campaign_id, day, kind, placement, path, locale, count)
  values (p_campaign, (now() at time zone 'Europe/Zurich')::date, p_kind, left(p_placement,40), left(coalesce(p_path,''),120), left(coalesce(p_locale,'en'),5), 1)
  on conflict (campaign_id, day, kind, placement, path, locale) do update set count = sponsor_stats_daily.count + 1;
$$;
create or replace function public.bump_page_view(p_path text) returns void language sql security definer set search_path = public as $$
  insert into public.server_views_daily(day, views) values ((now() at time zone 'Europe/Zurich')::date, 1)
  on conflict (day) do update set views = server_views_daily.views + 1;
  insert into public.page_stats_daily(day, path, views) select (now() at time zone 'Europe/Zurich')::date, p_path, 1 where p_path ~ '^/[a-z0-9/-]{0,119}$'
  on conflict (day, path) do update set views = page_stats_daily.views + 1;
$$;
-- Visitors who accepted analytics cookies, per page (language prefixes merged)
create or replace function public.consented_page_stats(p_from date, p_to date, p_paths text[]) returns table(path text, views bigint, visitors bigint) language sql stable security definer set search_path = public as $$
  with v as (select case when regexp_replace(pv.path, '^/(de|fr|it|rm|hi|ta|te|ml|bn|gu|mr|kn|pa)(?=/|$)', '') = '' then '/' else regexp_replace(pv.path, '^/(de|fr|it|rm|hi|ta|te|ml|bn|gu|mr|kn|pa)(?=/|$)', '') end as p, pv.visitor_id
    from public.page_views pv where (pv.created_at at time zone 'Europe/Zurich')::date between p_from and p_to)
  select p, count(*), count(distinct visitor_id) from v where p = any(p_paths) group by p
  union all select '*', count(*), count(distinct visitor_id) from v where p = any(p_paths);
$$;
-- Retention promised in the privacy policy: visit records are deleted after 24 months
create or replace function public.purge_old_analytics() returns void language sql security definer set search_path = public as $$
  delete from public.page_views where created_at < now() - interval '24 months';
  delete from public.site_visitors where last_seen < now() - interval '24 months';
$$;
revoke all on function public.bump_sponsor_stat(uuid,text,text,text,text), public.bump_page_view(text), public.consented_page_stats(date,date,text[]), public.purge_old_analytics() from public, anon, authenticated;
grant execute on function public.bump_sponsor_stat(uuid,text,text,text,text), public.bump_page_view(text), public.consented_page_stats(date,date,text[]), public.purge_old_analytics() to service_role;
