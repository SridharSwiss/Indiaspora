-- Website assistant "Saathi": who asked (name + email, with consent) and what was asked. Server access only.
create table if not exists public.chat_sessions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) between 5 and 160),
  user_id uuid,
  locale text not null default 'en',
  start_path text,
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  last_at timestamptz not null default now()
);
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.chat_sessions(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  links jsonb not null default '[]',
  outcome text check (outcome in ('answered','offtopic','notfound','error')),
  rating smallint check (rating in (-1,1)),
  path text,
  model text,
  ms integer,
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_session_idx on public.chat_messages(session_id, created_at);
create index if not exists chat_sessions_last_idx on public.chat_sessions(last_at desc);
create index if not exists chat_sessions_email_idx on public.chat_sessions(lower(email));
alter table public.chat_sessions enable row level security;
alter table public.chat_messages enable row level security;
revoke all on public.chat_sessions, public.chat_messages from anon, authenticated;
grant all on public.chat_sessions, public.chat_messages to service_role;
