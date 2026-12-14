-- CJNF Cybersecurity Academy · Supabase Schema & Row Level Security (RLS)
-- Run this in your Supabase Dashboard -> SQL Editor

create table if not exists public.academy_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.academy_progress enable row level security;

create policy "Users can view their own academy progress"
  on public.academy_progress
  for select
  using (auth.uid() = user_id);

create policy "Users can insert their own academy progress"
  on public.academy_progress
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own academy progress"
  on public.academy_progress
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own academy progress"
  on public.academy_progress
  for delete
  using (auth.uid() = user_id);

create or replace function public.handle_academy_progress_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_academy_progress_updated_at on public.academy_progress;

create trigger set_academy_progress_updated_at
  before update on public.academy_progress
  for each row
  execute function public.handle_academy_progress_updated_at();
