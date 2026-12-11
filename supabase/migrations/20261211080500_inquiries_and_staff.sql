-- HIMAYA demo inquiries and the staff list.
-- Guests (anon) may only add inquiries. Only accounts listed in public.staff
-- may read, re-status or delete them. Being signed in is not enough.

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 100 and char_length(name) <= 100),
  email text not null check (
    char_length(email) <= 254
    and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ),
  visit_date date not null,
  -- Sanity limit only; never shown as a capacity.
  guests integer not null check (guests between 1 and 99),
  item_type text not null check (
    item_type in (
      'heritage-deluxe',
      'family-suite',
      'vip-villa',
      'grand-ballroom',
      'function-small',
      'function-medium',
      'chapel-ceremony'
    )
  ),
  consent boolean not null check (consent = true),
  is_demo boolean not null default true,
  status text not null default 'new' check (status in ('new', 'confirmed', 'declined'))
);

comment on table public.inquiries is 'Student demo inquiries from the HIMAYA concept site. Deleted after 30 days.';

create index inquiries_created_at_idx on public.inquiries (created_at desc);

create table public.staff (
  user_id uuid primary key references auth.users (id) on delete cascade
);

comment on table public.staff is 'Reservations desk access. Rows are added only by migration or SQL, never from the app.';

alter table public.inquiries enable row level security;
alter table public.staff enable row level security;

-- Start from nothing, then grant exactly what each role needs.
revoke all on table public.inquiries from anon, authenticated;
revoke all on table public.staff from anon, authenticated;

-- anon: INSERT only, and only the form's own columns.
grant insert (name, email, visit_date, guests, item_type, consent) on table public.inquiries to anon;

-- authenticated: read and delete, and update the status column only. RLS limits all of it to staff.
grant select, delete on table public.inquiries to authenticated;
grant update (status) on table public.inquiries to authenticated;
grant select on table public.staff to authenticated;

-- inquiries: anon may add a new demo inquiry, and nothing else.
create policy "Guests can add demo inquiries"
  on public.inquiries
  for insert
  to anon
  with check (consent = true and is_demo = true and status = 'new');

-- inquiries: staff only.
create policy "Staff can read inquiries"
  on public.inquiries
  for select
  to authenticated
  using (exists (select 1 from public.staff s where s.user_id = (select auth.uid())));

create policy "Staff can change inquiry status"
  on public.inquiries
  for update
  to authenticated
  using (exists (select 1 from public.staff s where s.user_id = (select auth.uid())))
  with check (exists (select 1 from public.staff s where s.user_id = (select auth.uid())));

create policy "Staff can delete inquiries"
  on public.inquiries
  for delete
  to authenticated
  using (exists (select 1 from public.staff s where s.user_id = (select auth.uid())));

-- staff: a signed-in user may see only their own row.
create policy "Users can see their own staff row"
  on public.staff
  for select
  to authenticated
  using (user_id = (select auth.uid()));
