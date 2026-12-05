-- Applied 2026-12-05: trigger/helper functions are not callable through the public API.
revoke execute on function public.record_user_login() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
do $$ declare r record; begin
  for r in select p.oid::regprocedure sig from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname='search_knowledge' loop
    execute format('alter function %s set search_path = public, extensions', r.sig);
  end loop; end $$;
