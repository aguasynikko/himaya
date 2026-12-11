-- Reservations desk staff. Rows are added only here, never from the app.
insert into public.staff (user_id)
values ('3dc9ff1f-7de8-4e8d-a500-333232293e56')
on conflict (user_id) do nothing;
