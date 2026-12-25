create table public.pindaian (
  path text primary key,
  pengguna uuid not null references auth.users on delete cascade,
  objek uuid not null,
  status text not null default 'proses' check (status in ('proses', 'bersih', 'bahaya')),
  alasan text,
  sha256 text,
  virustotal text,
  mulai_pada timestamptz not null default now()
);
create index pindaian_pengguna on public.pindaian (pengguna, mulai_pada desc);
alter table public.pindaian enable row level security;
revoke all on public.pindaian from public, anon, authenticated;
grant select (path, objek, status, alasan, virustotal, mulai_pada) on public.pindaian to authenticated;
grant select, update on public.pindaian to service_role;

create policy "lihat hasil sendiri atau admin" on public.pindaian for select to authenticated
using (pengguna = (select auth.uid()) or (select private.adalah_admin()));

create function public.mulai_pindai(path_berkas text)
returns table (status text, alasan text, boleh boolean)
language plpgsql volatile security definer set search_path = '' as $$
declare
  giliran boolean;
begin
  insert into public.pindaian as p (path, pengguna, objek)
  select o.name, u.id, o.id
  from storage.objects o
  join auth.users u on u.id::text = (storage.foldername(o.name))[1]
  where o.bucket_id = 'kiriman'
    and o.name = path_berkas
    and storage.foldername(o.name) = array[u.id::text]
  on conflict (path) do update set
    objek = excluded.objek,
    status = 'proses',
    alasan = null,
    sha256 = null,
    virustotal = null,
    mulai_pada = now()
  where (p.status = 'proses' and p.mulai_pada < now() - interval '3 minutes')
     or (p.status = 'bersih' and p.objek is distinct from excluded.objek);
  giliran := found;
  return query
    select p.status, p.alasan, giliran from public.pindaian p where p.path = path_berkas;
end;
$$;
revoke all on function public.mulai_pindai(text) from public, anon, authenticated;
grant execute on function public.mulai_pindai(text) to service_role;

create or replace function private.siapkan_kiriman() returns trigger
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  akun jsonb;
  pola text;
begin
  if uid is null then
    raise exception 'Masuk dengan Google dulu';
  end if;
  select i.identity_data into akun from auth.identities i
  where i.user_id = uid
    and i.provider = 'google'
    and i.identity_data ->> 'email_verified' = 'true'
    and nullif(btrim(i.identity_data ->> 'email'), '') is not null
  order by i.last_sign_in_at desc nulls last, i.created_at desc
  limit 1;
  if akun is null then
    raise exception 'Masuk dengan Google dulu';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text, 0));
  if (select count(*) from public.kiriman k
      where k.pengguna = uid and k.dibuat_pada > now() - interval '1 day') >= 5 then
    raise exception 'Batas 5 kiriman per hari sudah tercapai';
  end if;
  if new.berkas is null or array_position(new.berkas, null) is not null then
    raise exception 'Daftar berkas tidak valid';
  end if;
  if cardinality(new.berkas) > 3 then
    raise exception 'Maksimal 3 berkas';
  end if;
  pola := '^' || uid::text || '/[A-Za-z0-9][A-Za-z0-9._-]*[.](pdf|txt|docx)$';
  if exists (
    select 1 from unnest(new.berkas) b
    where char_length(b) > 200
      or b !~* pola
      or not exists (
        select 1 from storage.objects o
        join public.pindaian p on p.path = o.name and p.objek = o.id
        where o.bucket_id = 'kiriman'
          and o.name = b
          and p.pengguna = uid
          and p.status = 'bersih'
      )
  ) then
    raise exception 'Berkas bukan milik pengirim atau belum lolos pemindaian';
  end if;
  new.id := gen_random_uuid();
  new.pengguna := uid;
  new.nama := coalesce(
    nullif(btrim(akun ->> 'full_name'), ''),
    nullif(btrim(akun ->> 'name'), ''),
    btrim(akun ->> 'email')
  );
  new.email := btrim(akun ->> 'email');
  new.foto := coalesce(
    nullif(btrim(akun ->> 'avatar_url'), ''),
    nullif(btrim(akun ->> 'picture'), '')
  );
  new.status := 'baru';
  new.dibuat_pada := now();
  return new;
end;
$$;
revoke all on function private.siapkan_kiriman() from public, anon, authenticated;

update storage.buckets set allowed_mime_types = array[
  'application/pdf', 'text/plain',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
] where id = 'kiriman';

create or replace function private.boleh_unggah() returns boolean
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    return false;
  end if;
  if not exists (
    select 1 from auth.identities i
    where i.user_id = uid
      and i.provider = 'google'
      and i.identity_data ->> 'email_verified' = 'true'
  ) then
    return false;
  end if;
  perform pg_advisory_xact_lock(hashtextextended('kiriman', 1));
  if (select count(*) from public.pindaian p
      where p.pengguna = uid and p.status = 'bahaya' and p.mulai_pada > now() - interval '1 day') >= 10 then
    return false;
  end if;
  return (
    select count(*) filter (
        where storage.foldername(o.name) = array[uid::text]
          and o.created_at > now() - interval '1 day'
      ) < 6
      and coalesce(sum(coalesce((o.metadata ->> 'size')::bigint, 10485760)), 0) < 734003200
    from storage.objects o
    where o.bucket_id = 'kiriman'
  );
end;
$$;
revoke all on function private.boleh_unggah() from public, anon;
grant execute on function private.boleh_unggah() to authenticated;

drop policy "unggah ke folder sendiri" on storage.objects;
create policy "unggah ke folder sendiri" on storage.objects for insert to authenticated
with check (
  bucket_id = 'kiriman'
  and storage.foldername(name) = array[(select auth.uid())::text]
  and char_length(name) <= 200
  and name ~* ('^' || (select auth.uid())::text || '/[A-Za-z0-9][A-Za-z0-9._-]*[.](pdf|txt|docx)$')
  and private.boleh_unggah()
);

drop policy "baca berkas sendiri atau admin" on storage.objects;
create policy "baca berkas sendiri atau admin" on storage.objects for select to authenticated
using (
  bucket_id = 'kiriman'
  and (
    storage.foldername(name) = array[(select auth.uid())::text]
    or (
      (select private.adalah_admin())
      and exists (
        select 1 from public.pindaian p
        where p.path = storage.objects.name
          and p.objek = storage.objects.id
          and p.status = 'bersih'
      )
    )
  )
);
