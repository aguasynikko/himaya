-- Delete demo inquiries older than 30 days, daily at 02:15 Philippine time (18:15 UTC).
create extension if not exists pg_cron with schema pg_catalog;

grant usage on schema cron to postgres;

select cron.schedule(
  'himaya-delete-old-inquiries',
  '15 18 * * *',
  $$delete from public.inquiries where created_at < now() - interval '30 days'$$
);
