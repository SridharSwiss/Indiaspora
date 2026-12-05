-- Applied 2026-12-05. Records every sign-in (password, magic link, Google) in public.user_logins
-- when Supabase Auth creates a session; works without the service-role key on the web server.
create or replace function public.record_user_login() returns trigger
language plpgsql security definer set search_path = public, auth as $$
declare
  ua text := coalesce(new.user_agent, '');
  u record;
begin
  select email, raw_app_meta_data->>'provider' as provider into u from auth.users where id = new.user_id;
  insert into public.user_logins (user_id, email, provider, country, device, browser, os, created_at)
  values (
    new.user_id, u.email, u.provider, null,
    case when ua ~* 'ipad|tablet' then 'Tablet' when ua ~* 'mobi|android|iphone' then 'Mobile' when ua = '' then null else 'Desktop' end,
    case when ua ~* 'indiasporaapp' then 'Indiaspora app' when ua ~* 'edg/' then 'Edge' when ua ~* 'opr/|opera' then 'Opera'
         when ua ~* 'firefox|fxios' then 'Firefox' when ua ~* 'chrome|crios' then 'Chrome' when ua ~* 'safari' then 'Safari' when ua = '' then null else 'Other' end,
    case when ua ~* 'iphone|ipad|ios' then 'iOS' when ua ~* 'android' then 'Android' when ua ~* 'windows' then 'Windows'
         when ua ~* 'mac os' then 'macOS' when ua ~* 'linux' then 'Linux' when ua = '' then null else 'Other' end,
    new.created_at
  );
  return new;
exception when others then
  return new; -- logging must never block a login
end $$;

drop trigger if exists on_auth_session_created on auth.sessions;
create trigger on_auth_session_created after insert on auth.sessions
  for each row execute function public.record_user_login();
