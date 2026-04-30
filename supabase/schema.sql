-- NutriAI Supabase schema
-- Run this in your Supabase project's SQL editor once, then enable
-- Google + Apple + Email providers under Authentication → Providers.

-- Helper: updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------
-- profiles: one row per authenticated user
-- ----------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  email text,
  avatar text,
  goal text not null default 'maintain',
  age integer not null default 25,
  height_cm integer not null default 170,
  weight_kg numeric not null default 70,
  activity text not null default 'moderate',
  diet text[] not null default '{}',
  allergies text,
  daily_calories integer not null default 2000,
  protein_g integer not null default 130,
  carbs_g integer not null default 230,
  fat_g integer not null default 70,
  is_premium boolean not null default false,
  streak integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

-- Auto-create a profile row whenever a new auth user is created
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1), ''),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------
-- meals
-- ----------------------------------------------------------------------
create table if not exists public.meals (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  date date not null,
  meal text not null,
  time text not null,
  serving_size numeric not null,
  note text,
  food jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists meals_user_date_idx on public.meals (user_id, date);

-- ----------------------------------------------------------------------
-- water
-- ----------------------------------------------------------------------
create table if not exists public.water (
  user_id uuid not null references auth.users (id) on delete cascade,
  date date not null,
  glasses numeric not null default 0,
  goal integer not null default 8,
  updated_at timestamptz not null default now(),
  primary key (user_id, date)
);

drop trigger if exists water_updated_at on public.water;
create trigger water_updated_at
before update on public.water
for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------
-- chat messages
-- ----------------------------------------------------------------------
create table if not exists public.chat_messages (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null,
  text text not null,
  suggestions jsonb,
  ts bigint not null,
  created_at timestamptz not null default now()
);

create index if not exists chat_user_ts_idx on public.chat_messages (user_id, ts);

-- ----------------------------------------------------------------------
-- grocery
-- ----------------------------------------------------------------------
create table if not exists public.grocery (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  category text not null,
  checked boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists grocery_user_idx on public.grocery (user_id);

-- ----------------------------------------------------------------------
-- Row-Level Security: user can only see/modify their own rows
-- ----------------------------------------------------------------------
alter table public.profiles       enable row level security;
alter table public.meals          enable row level security;
alter table public.water          enable row level security;
alter table public.chat_messages  enable row level security;
alter table public.grocery        enable row level security;

drop policy if exists "profiles: self"      on public.profiles;
drop policy if exists "meals: self"         on public.meals;
drop policy if exists "water: self"         on public.water;
drop policy if exists "chat: self"          on public.chat_messages;
drop policy if exists "grocery: self"       on public.grocery;

create policy "profiles: self" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "meals: self" on public.meals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "water: self" on public.water
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "chat: self" on public.chat_messages
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "grocery: self" on public.grocery
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
