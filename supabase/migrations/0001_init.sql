-- Skema database Portal DISKOMINFOSP. Jalankan sekali di Supabase > SQL Editor.

create table public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null unique,
  role text not null default 'editor' check (role in ('superadmin','editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text not null,
  content text not null,
  image_url text,
  image_alt text not null default '',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index articles_published_idx on public.articles (published_at desc) where status = 'published';

create table public.programs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  icon text not null default 'globe',
  href text not null check (href ~ '^(https?://|/|#)'),
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.missions (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  icon text not null default 'globe',
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Tabel satu baris (halaman pengaturan)
create table public.profile_content (
  id int primary key default 1 check (id = 1),
  history text not null,
  vision text not null,
  tagline text not null,
  updated_at timestamptz not null default now()
);

create table public.welcome_message (
  id int primary key default 1 check (id = 1),
  body text not null,
  leader_name text not null,
  leader_title text not null,
  photo_url text,
  closing text not null default 'Salam,',
  updated_at timestamptz not null default now()
);

create table public.site_settings (
  id int primary key default 1 check (id = 1),
  agency_name text not null,
  logo_url text,
  address text not null,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  maps_url text,
  phone text,
  email text,
  instagram_url text,
  youtube_url text,
  facebook_url text,
  updated_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 200),
  phone text not null check (phone ~ '^[0-9]{8,15}$'),
  subject text not null default '' check (char_length(subject) <= 150),
  message text not null check (char_length(message) <= 3000),
  status text not null default 'baru' check (status in ('baru','diproses','selesai','arsip')),
  internal_note text not null default '',
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index contact_messages_rate_idx on public.contact_messages (ip_hash, created_at);

create function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

do $$
declare t text;
begin
  foreach t in array array['admin_users','articles','programs','services','missions','profile_content','welcome_message','site_settings','contact_messages'] loop
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

-- Peran admin yang sedang login (null kalau bukan admin aktif)
create function public.admin_role() returns text
language sql stable security definer set search_path = '' as $$
  select role from public.admin_users where id = auth.uid() and is_active
$$;

grant select on public.articles, public.programs, public.services, public.missions,
  public.profile_content, public.welcome_message, public.site_settings to anon, authenticated;
grant insert, update, delete on public.articles, public.programs, public.services, public.missions to authenticated;
grant insert, update on public.profile_content, public.welcome_message, public.site_settings to authenticated;
grant select on public.admin_users to authenticated;
grant select, delete on public.contact_messages to authenticated;
grant update (status, internal_note) on public.contact_messages to authenticated;

-- Publik hanya melihat yang sudah terbit / aktif
create policy public_read on public.articles for select to anon, authenticated
  using (status = 'published' and published_at <= now());
create policy public_read on public.programs for select to anon, authenticated using (is_active);
create policy public_read on public.services for select to anon, authenticated using (is_active);
create policy public_read on public.missions for select to anon, authenticated using (true);
create policy public_read on public.profile_content for select to anon, authenticated using (true);
create policy public_read on public.welcome_message for select to anon, authenticated using (true);
create policy public_read on public.site_settings for select to anon, authenticated using (true);

-- Editor dan superadmin: artikel, program, layanan
create policy admin_all on public.articles for all to authenticated
  using (public.admin_role() is not null) with check (public.admin_role() is not null);
create policy admin_all on public.programs for all to authenticated
  using (public.admin_role() is not null) with check (public.admin_role() is not null);
create policy admin_all on public.services for all to authenticated
  using (public.admin_role() is not null) with check (public.admin_role() is not null);

-- Hanya superadmin: profil, kata pengantar, identitas kantor
create policy super_all on public.missions for all to authenticated
  using (public.admin_role() = 'superadmin') with check (public.admin_role() = 'superadmin');
create policy super_all on public.profile_content for all to authenticated
  using (public.admin_role() = 'superadmin') with check (public.admin_role() = 'superadmin');
create policy super_all on public.welcome_message for all to authenticated
  using (public.admin_role() = 'superadmin') with check (public.admin_role() = 'superadmin');
create policy super_all on public.site_settings for all to authenticated
  using (public.admin_role() = 'superadmin') with check (public.admin_role() = 'superadmin');

create policy self_or_super on public.admin_users for select to authenticated
  using (id = auth.uid() or public.admin_role() = 'superadmin');

-- Pesan masuk: dibuat hanya oleh server (secret key), dikelola admin
create policy admin_read on public.contact_messages for select to authenticated using (public.admin_role() is not null);
create policy admin_update on public.contact_messages for update to authenticated
  using (public.admin_role() is not null) with check (public.admin_role() is not null);
create policy super_delete on public.contact_messages for delete to authenticated using (public.admin_role() = 'superadmin');

-- Penyimpanan gambar
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 3145728, array['image/jpeg','image/png','image/webp']);

create policy media_admin_select on storage.objects for select to authenticated
  using (bucket_id = 'media' and public.admin_role() is not null);
create policy media_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.admin_role() is not null);
create policy media_admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.admin_role() is not null);
