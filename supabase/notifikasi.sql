create extension if not exists pg_net with schema extensions;

create table private.notifikasi (
  pengguna uuid not null references auth.users on delete cascade,
  jenis text not null,
  waktu timestamptz not null default now(),
  primary key (pengguna, jenis)
);
alter table private.notifikasi enable row level security;
revoke all on private.notifikasi from public, anon, authenticated;

create function private.kabari_admin() returns trigger
language plpgsql volatile security definer set search_path = '' as $$
declare
  topik text;
  pengirim text;
begin
  if auth.uid() is null or private.adalah_admin() then
    return new;
  end if;
  select btrim(s.decrypted_secret) into topik
  from vault.decrypted_secrets s
  where s.name = 'ntfy_topik'
  order by s.updated_at desc nulls last, s.created_at desc
  limit 1;
  if topik is null or topik !~ '^[A-Za-z0-9_-]{1,64}$' then
    return new;
  end if;
  insert into private.notifikasi as n (pengguna, jenis) values (new.pengguna, tg_table_name)
  on conflict (pengguna, jenis) do update set waktu = now()
  where n.waktu < now() - interval '5 minutes';
  if not found then
    return new;
  end if;
  pengirim := case
    when nullif(btrim(new.nama), '') is null or new.nama ~ '\S+@\S+\.\S+' then 'Kontributor'
    else left(regexp_replace(btrim(new.nama), '[[:cntrl:]]+', ' ', 'g'), 80)
  end;
  perform net.http_post(
    url := 'https://ntfy.sh/',
    body := jsonb_build_object(
      'topic', topik,
      'title', case tg_table_name when 'tierlist' then 'Tier list perlu dicek' else 'Kiriman baru' end,
      'message', regexp_replace(btrim(new.judul), '[[:cntrl:]]+', ' ', 'g') || E'\nDari ' || pengirim,
      'click', 'https://azazeldx.github.io/perpustakaan-ai/'
        || case tg_table_name when 'tierlist' then 'tierlist.html#moderasi' else 'kontribusi.html' end
    )
  );
  return new;
exception when others then
  raise warning 'Notifikasi admin gagal: %', sqlstate;
  return new;
end;
$$;
revoke all on function private.kabari_admin() from public, anon, authenticated;

create trigger kabari_admin after insert on public.kiriman
for each row when (new.status = 'baru') execute function private.kabari_admin();
create trigger kabari_admin_baru after insert on public.tierlist
for each row when (new.status = 'menunggu') execute function private.kabari_admin();
create trigger kabari_admin_edit after update on public.tierlist
for each row when (new.status = 'menunggu' and old.status <> 'menunggu') execute function private.kabari_admin();

create function public.perlu_dicek() returns table (kiriman bigint, tierlist bigint)
language sql stable security invoker set search_path = '' as $$
  select
    (select count(*) from public.kiriman k where k.status = 'baru'),
    (select count(*) from public.tierlist t where t.status = 'menunggu')
  where (select private.adalah_admin());
$$;
revoke all on function public.perlu_dicek() from public, anon, authenticated;
grant execute on function public.perlu_dicek() to authenticated;
