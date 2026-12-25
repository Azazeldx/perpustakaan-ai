create table public.tierlist (
  id uuid primary key default gen_random_uuid(),
  pengguna uuid not null references auth.users on delete cascade,
  nama text not null,
  foto text,
  kategori text not null default 'model' check (kategori in ('model', 'skill', 'framework', 'harness')),
  judul text not null check (char_length(judul) between 1 and 80 and judul ~ '\S'),
  keterangan text not null default '' check (char_length(keterangan) <= 300),
  isi jsonb not null check (jsonb_typeof(isi) = 'array' and jsonb_array_length(isi) between 2 and 40),
  status text not null default 'menunggu' check (status in ('menunggu', 'tampil', 'ditolak')),
  dibuat_pada timestamptz not null default now(),
  diubah_pada timestamptz not null default now()
);
create index tierlist_pengguna on public.tierlist (pengguna, diubah_pada desc);
create index tierlist_status on public.tierlist (status, diubah_pada desc);
create index tierlist_kategori on public.tierlist (kategori, diubah_pada desc) where status = 'tampil';

create function private.siapkan_tierlist() returns trigger
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  peran text := coalesce(nullif(current_setting('role', true), 'none'), session_user);
  admin boolean := false;
  akun jsonb;
  spasi constant text := E' \t\r\n\f\u000B\u00A0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u200B\u2028\u2029\u202F\u205F\u3000\uFEFF';
  waktu timestamptz;
begin
  if tg_op = 'UPDATE' then
    new.id := old.id;
    new.pengguna := old.pengguna;
    new.dibuat_pada := old.dibuat_pada;
  end if;

  if uid is null then
    if tg_op = 'INSERT' or peran in ('anon', 'authenticated') then
      raise exception 'Masuk dengan Google dulu';
    end if;
    if (new.kategori, new.judul, new.keterangan, new.isi) is not distinct from (old.kategori, old.judul, old.keterangan, old.isi) then
      new.nama := old.nama;
      new.foto := old.foto;
      new.diubah_pada := old.diubah_pada;
      return new;
    end if;
  else
    admin := private.adalah_admin();

    if tg_op = 'UPDATE' then
      if not admin and new.status is distinct from old.status then
        raise exception 'Hanya admin yang bisa mengubah status' using errcode = '42501';
      end if;
      if (new.kategori, new.judul, new.keterangan, new.isi) is not distinct from (old.kategori, old.judul, old.keterangan, old.isi) then
        if admin then
          new.nama := old.nama;
          new.foto := old.foto;
          new.diubah_pada := old.diubah_pada;
          return new;
        end if;
        if old.pengguna <> uid then
          raise exception 'Hanya pembuatnya yang bisa mengubah isi tier list' using errcode = '42501';
        end if;
      elsif old.pengguna <> uid then
        raise exception 'Hanya pembuatnya yang bisa mengubah isi tier list' using errcode = '42501';
      end if;
    end if;

    select i.identity_data into akun from auth.identities i
    where i.user_id = uid
      and i.provider = 'google'
      and i.identity_data ->> 'email_verified' = 'true'
    order by i.last_sign_in_at desc nulls last, i.created_at desc
    limit 1;
    if akun is null then
      raise exception 'Masuk dengan Google dulu';
    end if;

    if tg_op = 'UPDATE' and (new.kategori, new.judul, new.keterangan, new.isi) is not distinct from (old.kategori, old.judul, old.keterangan, old.isi) then
      new.nama := old.nama;
      new.foto := old.foto;
      new.status := old.status;
      new.diubah_pada := old.diubah_pada;
      return new;
    end if;
  end if;

  if tg_op = 'INSERT' then
    perform pg_advisory_xact_lock(hashtextextended(uid::text, 2));
    if (select count(*) from public.tierlist t where t.pengguna = uid) >= 20 then
      raise exception 'Maksimal 20 tier list per akun. Hapus yang lama dulu';
    end if;
    new.id := gen_random_uuid();
    new.pengguna := uid;
  end if;

  if new.judul is null or char_length(new.judul) > 80 or char_length(btrim(new.judul, spasi)) = 0 or new.judul !~ '\S' then
    raise exception 'Judul wajib diisi dan maksimal 80 karakter';
  end if;
  if new.keterangan is not null and char_length(new.keterangan) > 300 then
    raise exception 'Keterangan maksimal 300 karakter';
  end if;

  if new.isi is null or jsonb_typeof(new.isi) <> 'array' then
    raise exception 'Isi tier list tidak valid';
  end if;
  if octet_length(new.isi::text) > 131072 then
    raise exception 'Isi tier list terlalu besar';
  end if;
  if jsonb_array_length(new.isi) not between 2 and 40 then
    raise exception 'Isi 2 sampai 40 item';
  end if;
  if exists (
    select 1 from jsonb_array_elements(new.isi) e
    where jsonb_typeof(e) <> 'object'
      or jsonb_typeof(e -> 'nama') is distinct from 'string'
      or jsonb_typeof(e -> 'tier') is distinct from 'string'
      or jsonb_typeof(e -> 'alasan') is distinct from 'string'
      or (e ->> 'tier') not in ('S', 'A', 'B', 'C', 'D')
      or char_length(e ->> 'nama') > 60
      or char_length(btrim(e ->> 'nama', spasi)) not between 1 and 60
      or (e ->> 'nama') !~ '\S'
      or char_length(e ->> 'alasan') > 300
      or char_length(btrim(e ->> 'alasan', spasi)) not between 1 and 300
      or (e ->> 'alasan') !~ '\S'
  ) then
    raise exception 'Tiap item butuh nama, tier, dan alasan';
  end if;
  if (select count(*) <> count(distinct lower(btrim(e ->> 'nama', spasi))) from jsonb_array_elements(new.isi) e) then
    raise exception 'Ada item yang dobel';
  end if;

  select jsonb_agg(jsonb_build_object(
    'nama', btrim(e.nilai ->> 'nama', spasi),
    'tier', e.nilai ->> 'tier',
    'alasan', btrim(e.nilai ->> 'alasan', spasi)
  ) order by e.urutan) into new.isi
  from jsonb_array_elements(new.isi) with ordinality as e(nilai, urutan);

  new.judul := btrim(new.judul, spasi);
  new.keterangan := btrim(coalesce(new.keterangan, ''), spasi);
  waktu := clock_timestamp();
  if tg_op = 'INSERT' then
    new.dibuat_pada := waktu;
  end if;
  new.diubah_pada := waktu;

  if uid is not null then
    new.nama := coalesce(
      nullif(btrim(akun ->> 'full_name', spasi), ''),
      nullif(btrim(akun ->> 'name', spasi), ''),
      'Tanpa nama'
    );
    new.foto := coalesce(
      nullif(btrim(akun ->> 'avatar_url', spasi), ''),
      nullif(btrim(akun ->> 'picture', spasi), '')
    );
    new.status := case when admin then 'tampil' else 'menunggu' end;
  else
    new.nama := old.nama;
    new.foto := old.foto;
  end if;

  return new;
end;
$$;
revoke all on function private.siapkan_tierlist() from public, anon, authenticated;

create trigger siapkan_tierlist before insert or update on public.tierlist
for each row execute function private.siapkan_tierlist();

alter table public.tierlist enable row level security;
revoke all on public.tierlist from public, anon, authenticated;
grant select (id, nama, foto, kategori, judul, keterangan, isi, status, dibuat_pada, diubah_pada) on public.tierlist to anon;
grant select, delete on public.tierlist to authenticated;
grant insert (kategori, judul, keterangan, isi) on public.tierlist to authenticated;
grant update (kategori, judul, keterangan, isi, status) on public.tierlist to authenticated;

create policy "baca yang tampil" on public.tierlist for select to anon
using (status = 'tampil');
create policy "baca yang tampil, milik sendiri, atau admin" on public.tierlist for select to authenticated
using (status = 'tampil' or pengguna = (select auth.uid()) or (select private.adalah_admin()));
create policy "buat sebagai diri sendiri" on public.tierlist for insert to authenticated
with check (pengguna = (select auth.uid()));
create policy "ubah milik sendiri atau admin" on public.tierlist for update to authenticated
using (pengguna = (select auth.uid()) or (select private.adalah_admin()))
with check (pengguna = (select auth.uid()) or (select private.adalah_admin()));
create policy "hapus milik sendiri atau admin" on public.tierlist for delete to authenticated
using (pengguna = (select auth.uid()) or (select private.adalah_admin()));
