create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table private.admin (
  email text primary key check (email = btrim(lower(email)) and email <> '')
);
alter table private.admin enable row level security;
revoke all on private.admin from public, anon, authenticated;

create table public.kiriman (
  id uuid primary key default gen_random_uuid(),
  pengguna uuid not null default auth.uid() references auth.users on delete cascade,
  nama text not null,
  email text not null,
  foto text,
  judul text not null check (char_length(judul) <= 120 and char_length(btrim(judul)) >= 1),
  teks text not null default '' check (char_length(teks) <= 20000),
  link text check (char_length(link) <= 500 and link ~ '^https?://[^[:space:][:cntrl:]/]+' and link !~ '[[:space:][:cntrl:]]'),
  berkas text[] not null default '{}' check (cardinality(berkas) <= 3 and array_position(berkas, null) is null),
  status text not null default 'baru' check (status in ('baru', 'dibuat', 'ditolak')),
  dibuat_pada timestamptz not null default now(),
  check (btrim(teks) <> '' or link is not null or cardinality(berkas) > 0)
);
create index kiriman_pengguna on public.kiriman (pengguna, dibuat_pada desc);
create index kiriman_status_dibuat on public.kiriman (status, dibuat_pada desc);
create index kiriman_dibuat on public.kiriman (dibuat_pada desc);

create function private.adalah_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.identities i
    join private.admin a on a.email = lower(i.identity_data ->> 'email')
    where i.user_id = (select auth.uid())
      and i.provider = 'google'
      and i.identity_data ->> 'email_verified' = 'true'
  );
$$;

create function private.boleh_unggah() returns boolean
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

create function private.siapkan_kiriman() returns trigger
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
  pola := '^' || uid::text || '/[A-Za-z0-9][A-Za-z0-9._-]*[.](pdf|txt|doc|docx)$';
  if exists (
    select 1 from unnest(new.berkas) b
    where char_length(b) > 200
      or b !~* pola
      or not exists (
        select 1 from storage.objects o
        where o.bucket_id = 'kiriman' and o.name = b
      )
  ) then
    raise exception 'Berkas bukan milik pengirim';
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

revoke all on all functions in schema private from public, anon, authenticated;
grant execute on function private.adalah_admin(), private.boleh_unggah() to authenticated;

create trigger siapkan_kiriman before insert on public.kiriman
for each row execute function private.siapkan_kiriman();

create function public.saya_admin() returns boolean
language sql stable security invoker set search_path = '' as $$
  select private.adalah_admin();
$$;
revoke all on function public.saya_admin() from public, anon;
grant execute on function public.saya_admin() to authenticated;

alter table public.kiriman enable row level security;
revoke all on public.kiriman from public, anon, authenticated;
grant select on public.kiriman to authenticated;
grant insert (judul, teks, link, berkas) on public.kiriman to authenticated;
grant update (status) on public.kiriman to authenticated;

create policy "lihat milik sendiri atau admin" on public.kiriman for select to authenticated
using (pengguna = (select auth.uid()) or (select private.adalah_admin()));
create policy "kirim sebagai diri sendiri" on public.kiriman for insert to authenticated
with check (pengguna = (select auth.uid()));
create policy "admin ubah status" on public.kiriman for update to authenticated
using ((select private.adalah_admin())) with check ((select private.adalah_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('kiriman', 'kiriman', false, 10485760, array[
  'application/pdf', 'text/plain', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "unggah ke folder sendiri" on storage.objects for insert to authenticated
with check (
  bucket_id = 'kiriman'
  and storage.foldername(name) = array[(select auth.uid())::text]
  and char_length(name) <= 200
  and name ~* ('^' || (select auth.uid())::text || '/[A-Za-z0-9][A-Za-z0-9._-]*[.](pdf|txt|doc|docx)$')
  and private.boleh_unggah()
);
create policy "baca berkas sendiri atau admin" on storage.objects for select to authenticated
using (
  bucket_id = 'kiriman'
  and (storage.foldername(name) = array[(select auth.uid())::text] or (select private.adalah_admin()))
);

alter table private.admin add column pemilik boolean not null default false;

create function private.adalah_pemilik() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.identities i
    join private.admin a on a.email = lower(i.identity_data ->> 'email')
    where i.user_id = (select auth.uid())
      and i.provider = 'google'
      and i.identity_data ->> 'email_verified' = 'true'
      and a.pemilik
  );
$$;

create function private.daftar_admin() returns table (email text, pemilik boolean)
language sql stable security definer set search_path = '' as $$
  select a.email, a.pemilik from private.admin a
  where (select private.adalah_pemilik())
  order by a.pemilik desc, a.email;
$$;

create function private.tambah_admin(email_baru text) returns void
language plpgsql volatile security definer set search_path = '' as $$
declare
  bersih text := lower(btrim(email_baru));
begin
  if not private.adalah_pemilik() then
    raise exception 'Hanya pemilik yang bisa mengatur admin' using errcode = '42501';
  end if;
  if bersih is null or char_length(bersih) > 254 or bersih !~ '^[a-z0-9._%+-]+@[a-z0-9-]+([.][a-z0-9-]+)+$' then
    raise exception 'Email tidak valid';
  end if;
  insert into private.admin (email) values (bersih) on conflict (email) do nothing;
  if not found then
    raise exception 'Email itu sudah jadi admin';
  end if;
end;
$$;

create function private.cabut_admin(email_lama text) returns void
language plpgsql volatile security definer set search_path = '' as $$
begin
  if not private.adalah_pemilik() then
    raise exception 'Hanya pemilik yang bisa mengatur admin' using errcode = '42501';
  end if;
  delete from private.admin a where a.email = lower(btrim(email_lama)) and not a.pemilik;
  if not found then
    raise exception 'Admin itu tidak ada atau tidak bisa dicabut';
  end if;
end;
$$;

revoke all on function private.adalah_pemilik(), private.daftar_admin(), private.tambah_admin(text), private.cabut_admin(text) from public, anon, authenticated;
grant execute on function private.daftar_admin(), private.tambah_admin(text), private.cabut_admin(text) to authenticated;

create function public.daftar_admin() returns table (email text, pemilik boolean)
language sql stable security invoker set search_path = '' as $$
  select * from private.daftar_admin();
$$;
create function public.tambah_admin(email_baru text) returns void
language sql volatile security invoker set search_path = '' as $$
  select private.tambah_admin(email_baru);
$$;
create function public.cabut_admin(email_lama text) returns void
language sql volatile security invoker set search_path = '' as $$
  select private.cabut_admin(email_lama);
$$;
revoke all on function public.daftar_admin(), public.tambah_admin(text), public.cabut_admin(text) from public, anon, authenticated;
grant execute on function public.daftar_admin(), public.tambah_admin(text), public.cabut_admin(text) to authenticated;
