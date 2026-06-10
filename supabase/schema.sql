create table if not exists public.priests (
  id text primary key,
  name text not null,
  image text default '',
  rating numeric default 0,
  reviews integer default 0,
  location text not null,
  address text default '',
  distance text default 'Nearby',
  experience text not null,
  specialties text[] not null default '{}',
  "serviceModes" text[] not null default '{"In Person","Virtual"}',
  "pujaCounts" jsonb default '{}'::jsonb,
  "priceRange" text default 'Pricing on request',
  available boolean default true,
  bio text not null,
  languages text[] not null default '{}',
  education text default 'Verification pending',
  phone text not null,
  email text default '',
  "createdAt" timestamptz default now()
);

alter table public.priests add column if not exists address text default '';
alter table public.priests add column if not exists "serviceModes" text[] not null default '{"In Person","Virtual"}';
alter table public.priests add column if not exists "pujaCounts" jsonb default '{}'::jsonb;

create table if not exists public.app_users (
  id text primary key,
  name text not null,
  email text,
  phone text,
  role text default 'user',
  "priestId" text,
  "createdAt" timestamptz default now()
);

create table if not exists public.bookings (
  id text primary key,
  "priestId" text not null,
  "priestName" text not null,
  "ritualId" text not null,
  "ritualName" text not null,
  price text default '',
  date text not null,
  time text not null,
  address text not null,
  "customerName" text default '',
  "customerPhone" text default '',
  status text default 'pending',
  "createdAt" timestamptz default now()
);

alter table public.priests enable row level security;
alter table public.app_users enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "Public can read priests" on public.priests;
create policy "Public can read priests"
on public.priests for select
using (true);

drop policy if exists "Public can read bookings" on public.bookings;
create policy "Public can read bookings"
on public.bookings for select
using (true);
