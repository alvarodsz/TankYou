-- Log de alterações (v1.53). Gravado por triggers; o app só lê.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.audit_log(
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  user_id uuid default auth.uid(),
  tank_id text,
  entity text not null,          -- coral | test | tank
  entity_id text not null,
  name text,
  action text not null,          -- create | update | move | remove | restore | delete
  changes jsonb not null default '[]'::jsonb,
  snapshot jsonb                 -- dados completos na exclusão
);
create index if not exists audit_log_at on public.audit_log(at desc);
create index if not exists audit_log_entity on public.audit_log(entity, entity_id, at desc);
alter table public.audit_log enable row level security;
drop policy if exists "owner reads log" on public.audit_log;
create policy "owner reads log" on public.audit_log for select to authenticated using ((select public.is_owner()));
revoke insert, update, delete, truncate on public.audit_log from anon, authenticated;
grant select on public.audit_log to authenticated;

-- vazio, "" e false contam como "sem valor"
create or replace function private.jnorm(v jsonb) returns jsonb language sql immutable set search_path='' as $$
  select case when v is null or v='null'::jsonb or v='""'::jsonb or v='false'::jsonb then null else v end $$;

create or replace function private.jdiff(o jsonb, n jsonb) returns jsonb language plpgsql immutable set search_path='' as $$
declare k text; sk text; ov jsonb; nv jsonb; r jsonb := '[]'::jsonb; e jsonb; oe jsonb; oid text;
begin
  o := coalesce(o,'{}'::jsonb); n := coalesce(n,'{}'::jsonb);
  for k in select x from (select jsonb_object_keys(o) x union select jsonb_object_keys(n)) s order by 1 loop
    continue when k in ('updatedAt','history');
    ov := private.jnorm(o->k); nv := private.jnorm(n->k);
    continue when ov is not distinct from nv;
    if k in ('gallery','frags') then
      ov := coalesce(ov,'[]'::jsonb); nv := coalesce(nv,'[]'::jsonb);
      for e in select * from jsonb_array_elements(nv) loop
        oe := (select x from jsonb_array_elements(ov) x where x->>'id' = e->>'id' limit 1);
        if oe is null then
          r := r || jsonb_build_array(jsonb_build_object('k',k,'op','add','v', case when k='frags' then e - 'history' else e end));
        elsif k='frags' then
          for sk in select x from (select jsonb_object_keys(oe) x union select jsonb_object_keys(e) x) s order by 1 loop
            continue when sk in ('history','id');
            if sk='photos' then
              if private.jnorm(oe->'photos'->'blue') is distinct from private.jnorm(e->'photos'->'blue') then
                r := r || jsonb_build_array(jsonb_build_object('k','frag','id',e->>'id','label',e->>'label','f','photos.blue','o',oe->'photos'->'blue','n',e->'photos'->'blue')); end if;
              if private.jnorm(oe->'photos'->'white') is distinct from private.jnorm(e->'photos'->'white') then
                r := r || jsonb_build_array(jsonb_build_object('k','frag','id',e->>'id','label',e->>'label','f','photos.white','o',oe->'photos'->'white','n',e->'photos'->'white')); end if;
            elsif private.jnorm(oe->sk) is distinct from private.jnorm(e->sk) then
              r := r || jsonb_build_array(jsonb_build_object('k','frag','id',e->>'id','label',e->>'label','f',sk,'o',oe->sk,'n',e->sk));
            end if;
          end loop;
        elsif private.jnorm(oe - 'd') is distinct from private.jnorm(e - 'd') then
          r := r || jsonb_build_array(jsonb_build_object('k',k,'op','edit','o',oe,'n',e));
        end if;
      end loop;
      for e in select * from jsonb_array_elements(ov) loop
        if not exists (select 1 from jsonb_array_elements(nv) x where x->>'id' = e->>'id') then
          r := r || jsonb_build_array(jsonb_build_object('k',k,'op','del','v', case when k='frags' then e - 'history' else e end));
        end if;
      end loop;
    elsif jsonb_typeof(coalesce(ov,'{}'::jsonb))='object' and jsonb_typeof(coalesce(nv,'{}'::jsonb))='object' then
      for sk in select x from (select jsonb_object_keys(coalesce(ov,'{}'::jsonb)) x union select jsonb_object_keys(coalesce(nv,'{}'::jsonb))) s order by 1 loop
        if private.jnorm(ov->sk) is distinct from private.jnorm(nv->sk) then
          r := r || jsonb_build_array(jsonb_build_object('k',k||'.'||sk,'o',ov->sk,'n',nv->sk)); end if;
      end loop;
    else
      r := r || jsonb_build_array(jsonb_build_object('k',k,'o',ov,'n',nv));
    end if;
  end loop;
  return r;
end $$;

-- v1.74: lê old/new via to_jsonb, porque tanks não tem tank_id (referência direta quebrava todo insert/update/delete de aquário)
create or replace function private.audit_row() returns trigger language plpgsql security definer set search_path='' as $$
declare ent text := case tg_table_name when 'corals' then 'coral' when 'tests' then 'test' else 'tank' end;
  o jsonb := case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) end;
  n jsonb := case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) end;
  d jsonb; nm text; ch jsonb; act text; tk text; rid text;
begin
  d := case when tg_op='DELETE' then o->'data' else n->'data' end;
  rid := case when tg_op='DELETE' then o->>'id' else n->>'id' end;
  nm := case when ent='test' then concat_ws(' ', d->>'date', d->>'time') else d->>'name' end;
  tk := case when ent='tank' then rid when tg_op='DELETE' then o->>'tank_id' else n->>'tank_id' end;
  if tg_op='INSERT' then
    act := 'create';
    ch := case when ent='coral' then jsonb_build_array(jsonb_strip_nulls(jsonb_build_object('group',d->'group','species',d->'species','origin',d->'origin','wish',d->'wish')))
               else jsonb_build_array(d - 'updatedAt') end;
    insert into public.audit_log(tank_id,entity,entity_id,name,action,changes) values (tk,ent,rid,nm,act,ch);
  elsif tg_op='UPDATE' then
    ch := private.jdiff(o->'data', n->'data');
    act := 'update';
    if ent<>'tank' and (o->>'tank_id') is distinct from (n->>'tank_id') then
      ch := jsonb_build_array(jsonb_build_object('k','tank',
              'o',(select t.data->>'name' from public.tanks t where t.id=o->>'tank_id'),
              'n',(select t.data->>'name' from public.tanks t where t.id=n->>'tank_id'))) || ch;
      act := 'move';
    end if;
    -- v1.71: remover do aquário (data.gone = {reason, at}) e voltar ao aquário
    if ent='coral' then
      if private.jnorm(o->'data'->'gone') is null and private.jnorm(n->'data'->'gone') is not null then act := 'remove';
      elsif private.jnorm(o->'data'->'gone') is not null and private.jnorm(n->'data'->'gone') is null then act := 'restore';
      end if;
    end if;
    if jsonb_array_length(ch)=0 then return null; end if;
    insert into public.audit_log(tank_id,entity,entity_id,name,action,changes) values (tk,ent,rid,nm,act,ch);
  else
    insert into public.audit_log(tank_id,entity,entity_id,name,action,snapshot) values (tk,ent,rid,nm,'delete',o->'data');
  end if;
  return null;
end $$;
revoke all on function private.audit_row() from public, anon, authenticated;

drop trigger if exists audit_corals on public.corals;
create trigger audit_corals after insert or update or delete on public.corals for each row execute function private.audit_row();
drop trigger if exists audit_tests on public.tests;
create trigger audit_tests after insert or update or delete on public.tests for each row execute function private.audit_row();
drop trigger if exists audit_tanks on public.tanks;
create trigger audit_tanks after insert or update of data or delete on public.tanks for each row execute function private.audit_row();
