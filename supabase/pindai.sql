create table public.pindaian (
  path text primary key,
  pengguna uuid not null references auth.users on delete cascade,
  status text not null default 'proses' check (status in ('proses', 'bersih', 'bahaya')),
  alasan text,
  sha256 text,
  virustotal text,
  mulai_pada timestamptz not null default now()
);
create index pindaian_pengguna on public.pindaian (pengguna, mulai_pada desc);
alter table public.pindaian enable row level security;
revoke all on public.pindaian from public, anon, authenticated;
grant select (path, status, alasan, virustotal, mulai_pada) on public.pindaian to authenticated;
grant select, update on public.pindaian to service_role;

create policy "lihat hasil sendiri atau admin" on public.pindaian for select to authenticated
using (pengguna = (select auth.uid()) or (select private.adalah_admin()));

create function public.mulai_pindai(path_berkas text)
returns table (status text, alasan text, boleh boolean)
language plpgsql volatile security definer set search_path = '' as $$
declare
  giliran boolean;
begin
  insert into public.pindaian as p (path, pengguna)
  select o.name, u.id
  from storage.objects o
  join auth.users u on storage.foldername(o.name) = array[u.id::text]
  where o.bucket_id = 'kiriman' and o.name = path_berkas
  on conflict (path) do update set mulai_pada = now()
  where p.status = 'proses' and p.mulai_pada < now() - interval '3 minutes';
  giliran := found;
  return query
    select p.status, p.alasan, giliran from public.pindaian p where p.path = path_berkas;
end;
$$;
revoke all on function public.mulai_pindai(text) from public, anon, authenticated;
grant execute on function public.mulai_pindai(text) to service_role;

create function private.wajib_bersih() returns trigger
language plpgsql volatile security definer set search_path = '' as $$
begin
  if exists (
    select 1 from unnest(new.berkas) b
    where not exists (
      select 1 from public.pindaian p
      where p.path = b and p.pengguna = new.pengguna and p.status = 'bersih'
    )
  ) then
    raise exception 'Ada berkas yang belum lolos pemindaian';
  end if;
  return new;
end;
$$;
revoke all on function private.wajib_bersih() from public, anon, authenticated;
create trigger wajib_bersih before insert on public.kiriman
for each row execute function private.wajib_bersih();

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
      and exists (select 1 from public.pindaian p where p.path = storage.objects.name and p.status = 'bersih')
    )
  )
);
