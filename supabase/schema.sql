-- SectorHub: Supabase SQL Editor-ში გაუშვით ერთხელ
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  team_name text not null check (char_length(btrim(team_name)) between 2 and 80),
  captain_name text not null check (char_length(btrim(captain_name)) between 3 and 80),
  captain_phone text not null check (char_length(regexp_replace(captain_phone,'\D','','g')) between 9 and 15),
  captain_email text not null check (captain_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  captain_social text,
  vice_captain_name text not null check (char_length(btrim(vice_captain_name)) between 3 and 80),
  other_members text[] not null check (cardinality(other_members) between 1 and 4),
  status text not null default 'pending' check (status in ('pending','paid')),
  created_at timestamptz not null default now()
);

alter table public.registrations enable row level security;

revoke all on public.registrations from anon, authenticated;
grant insert on public.registrations to anon, authenticated;
grant select, update, delete on public.registrations to authenticated;

-- საჯაროდ მხოლოდ INSERT (სტატუსი მხოლოდ pending)
create policy "public insert" on public.registrations
  for insert to anon, authenticated with check (status = 'pending');

-- SELECT / UPDATE / DELETE მხოლოდ ადმინს
create policy "admin select" on public.registrations
  for select to authenticated using (lower(auth.jwt() ->> 'email') = 'sectorhub.03@gmail.com');
create policy "admin update" on public.registrations
  for update to authenticated using (lower(auth.jwt() ->> 'email') = 'sectorhub.03@gmail.com')
  with check (lower(auth.jwt() ->> 'email') = 'sectorhub.03@gmail.com');
create policy "admin delete" on public.registrations
  for delete to authenticated using (lower(auth.jwt() ->> 'email') = 'sectorhub.03@gmail.com');
