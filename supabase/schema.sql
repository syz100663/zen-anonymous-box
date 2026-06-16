create extension if not exists pgcrypto;

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  content text not null check (
    char_length(trim(content)) > 0
    and char_length(content) <= 300
  ),
  reply text check (reply is null or char_length(reply) <= 1000),
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists questions_created_at_idx
  on public.questions (created_at desc);

create index if not exists questions_public_created_at_idx
  on public.questions (is_public, created_at desc);

alter table public.questions enable row level security;

-- This project reads and writes Supabase only from Next.js server routes
-- with SUPABASE_SERVICE_ROLE_KEY. Do not expose that key in client code.
