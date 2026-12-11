-- Tank You v1.160: lixeira de fotos + backup semanal (aplicado no projeto dkypcjxvtvgsbdovlkpk em 2026-12-11).
-- Nenhum segredo aqui: a chave do backup é gerada dentro do banco e fica só no Vault.

create table public.photo_trash (
  path text primary key,
  trashed_at timestamptz not null default now(),
  kind text not null default 'coral',   -- coral | tank | tank_deleted
  ref_id text,
  ref_name text,
  item jsonb                            -- item da galeria do habitante (light, d, frag...)
);
alter table public.photo_trash enable row level security;
revoke all on public.photo_trash from anon;
grant select, insert, update, delete on public.photo_trash to authenticated;
create policy "owner all photo_trash" on public.photo_trash for all to authenticated
  using ((select public.is_owner())) with check ((select public.is_owner()));

insert into storage.buckets (id, name, public, file_size_limit) values ('backups', 'backups', false, 52428800)
on conflict (id) do nothing;

create extension if not exists pg_cron;
create extension if not exists pg_net;
select vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'tankyou_backup_key', 'Chave do backup semanal do Tank You')
where not exists (select 1 from vault.secrets where name = 'tankyou_backup_key');
create or replace function public.backup_key_ok(k text) returns boolean language sql security definer set search_path = '' as $$
  select coalesce(k is not null and length(k) > 0 and k = (select decrypted_secret from vault.decrypted_secrets where name = 'tankyou_backup_key'), false);
$$;
revoke all on function public.backup_key_ok(text) from public, anon, authenticated;
grant execute on function public.backup_key_ok(text) to service_role;

-- Todo domingo 06:00 UTC (03:00 em Brasília). Código da função: supabase/weekly-backup.ts
select cron.schedule('tankyou-weekly-backup', '0 6 * * 0', $job$
  select net.http_post(
    url := 'https://dkypcjxvtvgsbdovlkpk.supabase.co/functions/v1/weekly-backup',
    headers := jsonb_build_object('Content-Type','application/json','x-backup-key',(select decrypted_secret from vault.decrypted_secrets where name='tankyou_backup_key')),
    body := '{}'::jsonb, timeout_milliseconds := 150000);
$job$);
