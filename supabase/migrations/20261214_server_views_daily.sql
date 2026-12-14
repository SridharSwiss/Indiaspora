create table if not exists public.server_views_daily (day date primary key, views bigint not null default 0);
alter table public.server_views_daily enable row level security;
create or replace function public.bump_server_view() returns void language sql security definer set search_path = public as $$
  insert into public.server_views_daily(day, views) values ((now() at time zone 'Europe/Zurich')::date, 1)
  on conflict (day) do update set views = server_views_daily.views + 1;
$$;
revoke all on function public.bump_server_view() from public, anon, authenticated;
grant execute on function public.bump_server_view() to service_role;
