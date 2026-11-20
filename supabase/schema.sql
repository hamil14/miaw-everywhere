-- =====================================================================
-- Miaw Everywhere — database setup for Supabase
-- Run once: Supabase Dashboard → SQL Editor → New query → paste all → Run.
-- Safe to run again after changes (drops and recreates its own objects).
-- =====================================================================

-- ---------- Tables ----------------------------------------------------

create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text not null unique
              check (username ~ '^[a-z0-9_.]{3,15}$'
                     and username not in ('anonim','admin','miaw','miaweverywhere','support')),
  is_admin    boolean not null default false,
  created_at  timestamptz not null default now()
);

-- Private profile data: only the owner can read it.
create table if not exists public.profile_private (
  id          uuid primary key references public.profiles(id) on delete cascade,
  prov        text not null check (prov ~ '^[0-9]{2}$'),
  kota        text not null check (char_length(kota) between 3 and 60),
  consent_at  timestamptz not null default now()
);

create table if not exists public.cats (
  id             uuid primary key default gen_random_uuid(),
  reporter       uuid references public.profiles(id) on delete set null,  -- null = "Spotter anonim"
  nama           text not null check (char_length(btrim(nama)) between 1 and 20),
  warna          text not null check (warna in ('Oren','Hitam','Putih','Tabby','Calico','Tortie','Abu-abu','Lain-lain')),
  note           text not null default '' check (char_length(note) <= 30),
  kondisi        text not null check (kondisi in ('Liar','Sudah ada pemilik','Rutin difeed','Perlu bantuan')),
  sifat          text[] not null check (cardinality(sifat) between 1 and 6
                   and sifat <@ array['Clingy','Pemalu','Cerewet','Minta makan','Cuek','Galak']),
  lat            double precision not null check (lat between -11.5 and 6.5),
  lng            double precision not null check (lng between 94.5 and 141.5),
  prov           text not null check (prov ~ '^[0-9]{2}$'),
  kota           text not null check (char_length(kota) between 3 and 60),
  alamat         text not null default '' check (char_length(alamat) <= 60),
  photos         text[] not null check (cardinality(photos) between 1 and 3),
  likes          integer not null default 0,
  moments_count  integer not null default 0,
  hidden         boolean not null default false,
  created_at     timestamptz not null default now(),
  last_seen      timestamptz not null default now(),
  constraint cats_note_for_lain check (warna <> 'Lain-lain' or char_length(btrim(note)) between 1 and 30)
);
create index if not exists cats_created_idx  on public.cats (created_at desc);
create index if not exists cats_reporter_idx on public.cats (reporter);

create table if not exists public.moments (
  id          uuid primary key default gen_random_uuid(),
  cat_id      uuid not null references public.cats(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  text        text not null default '' check (char_length(text) <= 185),
  photo       text,
  hidden      boolean not null default false,
  created_at  timestamptz not null default now(),
  constraint moments_not_empty check (char_length(btrim(text)) > 0 or photo is not null)
);
create index if not exists moments_cat_idx  on public.moments (cat_id, created_at desc);
create index if not exists moments_user_idx on public.moments (user_id);

create table if not exists public.likes (
  cat_id      uuid not null references public.cats(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (cat_id, user_id)
);
create index if not exists likes_user_idx on public.likes (user_id);

-- Points are written only by triggers, never by the app.
create table if not exists public.points (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  amount      integer not null,
  kind        text not null check (kind in ('spot','momen')),
  cat_id      uuid references public.cats(id) on delete cascade,      -- 'spot': removed with the cat
  about_cat   uuid,                                                  -- 'momen': which cat (no FK)
  moment_id   uuid references public.moments(id) on delete cascade,   -- 'momen': removed with the moment
  created_at  timestamptz not null default now()
);
create index if not exists points_week_idx on public.points (created_at);
create index if not exists points_user_idx on public.points (user_id);

create table if not exists public.reports (
  id           bigint generated always as identity primary key,
  target_type  text not null check (target_type in ('cat','moment')),
  target_id    uuid not null,
  reporter     uuid not null references public.profiles(id) on delete cascade,
  reason       text not null check (reason in ('Spam atau iklan','Bukan kucing','Data pribadi orang lain','Kasar atau tidak pantas','Lainnya')),
  status       text not null default 'open' check (status in ('open','resolved')),
  created_at   timestamptz not null default now(),
  unique (target_type, target_id, reporter)
);
create index if not exists reports_open_idx on public.reports (status, target_type, target_id);

-- Upgrade for projects created with the first version: moment points used to survive
-- after their moment was deleted, which allowed farming points by deleting and reposting.
alter table public.points drop constraint if exists points_moment_id_fkey;
delete from public.points p where p.kind = 'momen'
  and (p.moment_id is null or not exists (select 1 from public.moments m where m.id = p.moment_id));
alter table public.points add constraint points_moment_id_fkey
  foreign key (moment_id) references public.moments(id) on delete cascade;

-- Daily limits are counted from this log, so deleting a post does not give the slot back.
-- Not reachable through the API at all (RLS on, no policies, no grants).
create table if not exists public.rate_events (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  kind        text not null check (kind in ('cat','moment','report')),
  created_at  timestamptz not null default now()
);
create index if not exists rate_events_idx on public.rate_events (user_id, kind, created_at);
insert into public.rate_events (user_id, kind, created_at)
  select reporter, 'cat', created_at from public.cats
  where reporter is not null and created_at > now() - interval '24 hours'
    and not exists (select 1 from public.rate_events);

create or replace function public.use_daily_slot(uid uuid, what text, lim int) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from rate_events where user_id = uid and created_at < now() - interval '2 days';
  if (select count(*) from rate_events where user_id = uid and kind = what
      and created_at > now() - interval '24 hours') >= lim then
    raise exception '%', 'LIMIT_' || upper(case what when 'cat' then 'cats' when 'moment' then 'moments' else 'reports' end)
      using errcode = 'P0001';
  end if;
  insert into rate_events (user_id, kind) values (uid, what);
end $$;

-- ---------- Helpers ---------------------------------------------------

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;

-- Monday 00:00 in Ternate time (WIT, UTC+9)
create or replace function public.week_start() returns timestamptz
language sql stable as $$
  select (date_trunc('week', now() at time zone 'Asia/Jayapura')) at time zone 'Asia/Jayapura'
$$;

-- ---------- Triggers: server decides the important fields ----------

create or replace function public.profiles_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'NOT_SIGNED_IN' using errcode = '42501'; end if;
  new.id := auth.uid();
  new.is_admin := false;
  new.created_at := now();
  return new;
end $$;
drop trigger if exists profiles_before_insert on public.profiles;
create trigger profiles_before_insert before insert on public.profiles
  for each row execute function public.profiles_before_insert();

create or replace function public.private_before_write() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.id := auth.uid();
  if tg_op = 'INSERT' then new.consent_at := now(); else new.consent_at := old.consent_at; end if;
  return new;
end $$;
drop trigger if exists private_before_write on public.profile_private;
create trigger private_before_write before insert or update on public.profile_private
  for each row execute function public.private_before_write();

create or replace function public.cats_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null or not exists (select 1 from profiles where id = uid) then
    raise exception 'NOT_SIGNED_IN' using errcode = '42501';
  end if;
  perform use_daily_slot(uid, 'cat', 10);
  if exists (select 1 from unnest(new.photos) p where p !~ ('^cats/' || uid::text || '/[0-9a-f-]{36}\.jpg$')) then
    raise exception 'BAD_PHOTO' using errcode = '22023';
  end if;
  new.id := gen_random_uuid();
  new.reporter := uid;
  new.nama := btrim(new.nama);
  new.note := case when new.warna = 'Lain-lain' then btrim(new.note) else '' end;
  new.alamat := btrim(coalesce(new.alamat, ''));
  new.likes := 0; new.moments_count := 0; new.hidden := false;
  new.created_at := now(); new.last_seen := now();
  return new;
end $$;
drop trigger if exists cats_before_insert on public.cats;
create trigger cats_before_insert before insert on public.cats
  for each row execute function public.cats_before_insert();

create or replace function public.cats_after_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into points (user_id, amount, kind, cat_id) values (new.reporter, 20, 'spot', new.id);
  return null;
end $$;
drop trigger if exists cats_after_insert on public.cats;
create trigger cats_after_insert after insert on public.cats
  for each row execute function public.cats_after_insert();

create or replace function public.moments_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null or not exists (select 1 from profiles where id = uid) then
    raise exception 'NOT_SIGNED_IN' using errcode = '42501';
  end if;
  if not exists (select 1 from cats where id = new.cat_id and not hidden) then
    raise exception 'CAT_NOT_FOUND' using errcode = 'P0002';
  end if;
  perform use_daily_slot(uid, 'moment', 30);
  if new.photo is not null and new.photo !~ ('^moments/' || uid::text || '/[0-9a-f-]{36}\.jpg$') then
    raise exception 'BAD_PHOTO' using errcode = '22023';
  end if;
  new.id := gen_random_uuid();
  new.user_id := uid;
  new.text := btrim(coalesce(new.text, ''));
  new.hidden := false;
  new.created_at := now();
  return new;
end $$;
drop trigger if exists moments_before_insert on public.moments;
create trigger moments_before_insert before insert on public.moments
  for each row execute function public.moments_before_insert();

-- +10 points at most once per cat per 24 hours, so posting many moments on one cat earns nothing extra.
create or replace function public.moments_after_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update cats set moments_count = moments_count + 1, last_seen = now() where id = new.cat_id;
  if not exists (select 1 from points where user_id = new.user_id and kind = 'momen'
                 and about_cat = new.cat_id and created_at > now() - interval '24 hours') then
    insert into points (user_id, amount, kind, about_cat, moment_id) values (new.user_id, 10, 'momen', new.cat_id, new.id);
  end if;
  return null;
end $$;
drop trigger if exists moments_after_insert on public.moments;
create trigger moments_after_insert after insert on public.moments
  for each row execute function public.moments_after_insert();

create or replace function public.moments_after_delete() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update cats set moments_count = greatest(moments_count - 1, 0) where id = old.cat_id;
  return null;
end $$;
drop trigger if exists moments_after_delete on public.moments;
create trigger moments_after_delete after delete on public.moments
  for each row execute function public.moments_after_delete();

create or replace function public.likes_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'NOT_SIGNED_IN' using errcode = '42501'; end if;
  new.user_id := auth.uid(); new.created_at := now();
  return new;
end $$;
drop trigger if exists likes_before_insert on public.likes;
create trigger likes_before_insert before insert on public.likes
  for each row execute function public.likes_before_insert();

create or replace function public.likes_after_change() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    update cats set likes = likes + 1 where id = new.cat_id;
  elsif coalesce(current_setting('miaw.keep_counts', true), '') <> 'on' then
    update cats set likes = greatest(likes - 1, 0) where id = old.cat_id;
  end if;
  return null;
end $$;
drop trigger if exists likes_after_change on public.likes;
create trigger likes_after_change after insert or delete on public.likes
  for each row execute function public.likes_after_change();

-- Reports: 20 per day per user; content is hidden automatically after 3 different people report it.
create or replace function public.reports_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null or not exists (select 1 from profiles where id = uid) then
    raise exception 'NOT_SIGNED_IN' using errcode = '42501';
  end if;
  perform use_daily_slot(uid, 'report', 20);
  if (new.target_type = 'cat' and not exists (select 1 from cats where id = new.target_id))
     or (new.target_type = 'moment' and not exists (select 1 from moments where id = new.target_id)) then
    raise exception 'TARGET_NOT_FOUND' using errcode = 'P0002';
  end if;
  new.reporter := uid; new.status := 'open'; new.created_at := now();
  return new;
end $$;
drop trigger if exists reports_before_insert on public.reports;
create trigger reports_before_insert before insert on public.reports
  for each row execute function public.reports_before_insert();

create or replace function public.reports_after_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(distinct reporter) from reports
      where target_type = new.target_type and target_id = new.target_id and status = 'open') >= 3 then
    if new.target_type = 'cat' then update cats set hidden = true where id = new.target_id;
    else update moments set hidden = true where id = new.target_id; end if;
  end if;
  return null;
end $$;
drop trigger if exists reports_after_insert on public.reports;
create trigger reports_after_insert after insert on public.reports
  for each row execute function public.reports_after_insert();

-- ---------- Row Level Security ----------------------------------------

alter table public.profiles        enable row level security;
alter table public.profile_private enable row level security;
alter table public.cats            enable row level security;
alter table public.moments         enable row level security;
alter table public.likes           enable row level security;
alter table public.points          enable row level security;
alter table public.reports         enable row level security;
alter table public.rate_events     enable row level security;

drop policy if exists "profiles: anyone can read usernames" on public.profiles;
create policy "profiles: anyone can read usernames" on public.profiles for select using (true);
drop policy if exists "profiles: create your own" on public.profiles;
create policy "profiles: create your own" on public.profiles for insert to authenticated with check (id = auth.uid());

drop policy if exists "private: read your own" on public.profile_private;
create policy "private: read your own" on public.profile_private for select to authenticated using (id = auth.uid());
drop policy if exists "private: create your own" on public.profile_private;
create policy "private: create your own" on public.profile_private for insert to authenticated with check (id = auth.uid());
drop policy if exists "private: update your own" on public.profile_private;
create policy "private: update your own" on public.profile_private for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "cats: visible to everyone" on public.cats;
create policy "cats: visible to everyone" on public.cats for select
  using (not hidden or reporter = auth.uid() or public.is_admin());
drop policy if exists "cats: add as yourself" on public.cats;
create policy "cats: add as yourself" on public.cats for insert to authenticated with check (reporter = auth.uid());
drop policy if exists "cats: delete your own (admin: any)" on public.cats;
create policy "cats: delete your own (admin: any)" on public.cats for delete to authenticated
  using (reporter = auth.uid() or public.is_admin());

drop policy if exists "moments: visible to everyone" on public.moments;
create policy "moments: visible to everyone" on public.moments for select
  using ((not hidden or user_id = auth.uid() or public.is_admin())
         and exists (select 1 from public.cats c where c.id = cat_id));
drop policy if exists "moments: add as yourself" on public.moments;
create policy "moments: add as yourself" on public.moments for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "moments: delete your own (admin: any)" on public.moments;
create policy "moments: delete your own (admin: any)" on public.moments for delete to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "likes: see your own" on public.likes;
create policy "likes: see your own" on public.likes for select to authenticated using (user_id = auth.uid());
drop policy if exists "likes: add your own" on public.likes;
create policy "likes: add your own" on public.likes for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "likes: remove your own" on public.likes;
create policy "likes: remove your own" on public.likes for delete to authenticated using (user_id = auth.uid());

drop policy if exists "points: see your own" on public.points;
create policy "points: see your own" on public.points for select to authenticated using (user_id = auth.uid());

drop policy if exists "reports: file as yourself" on public.reports;
create policy "reports: file as yourself" on public.reports for insert to authenticated with check (reporter = auth.uid());
drop policy if exists "reports: see your own (admin: all)" on public.reports;
create policy "reports: see your own (admin: all)" on public.reports for select to authenticated
  using (reporter = auth.uid() or public.is_admin());

-- Explicit table rights (only what the app needs; RLS above narrows them further)
revoke all on public.profiles, public.profile_private, public.cats, public.moments,
              public.likes, public.points, public.reports, public.rate_events from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.cats, public.moments to anon, authenticated;
grant insert on public.profiles, public.profile_private, public.cats, public.moments,
                public.likes, public.reports to authenticated;
grant select on public.profile_private, public.likes, public.points, public.reports to authenticated;
grant update (prov, kota) on public.profile_private to authenticated;
grant delete on public.cats, public.moments, public.likes to authenticated;
grant usage on all sequences in schema public to authenticated;

-- ---------- Functions the app calls ------------------------------------

create or replace function public.my_stats() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'points',  coalesce((select sum(amount) from points where user_id = auth.uid()), 0),
    'week',    coalesce((select sum(amount) from points where user_id = auth.uid() and created_at >= week_start()), 0),
    'cats',    (select count(*) from cats where reporter = auth.uid()),
    'moments', (select count(*) from moments where user_id = auth.uid()))
$$;

create or replace function public.leaderboard_week(n int default 5)
returns table (rank bigint, username text, points bigint, is_me boolean)
language sql stable security definer set search_path = public as $$
  with w as (select user_id, sum(amount)::bigint as pts from points
             where created_at >= week_start() group by user_id),
       r as (select user_id, pts, rank() over (order by pts desc) as rk from w)
  select r.rk, p.username, r.pts, coalesce(r.user_id = auth.uid(), false)
  from r join profiles p on p.id = r.user_id
  where r.rk <= least(greatest(n, 1), 20) or r.user_id = auth.uid()
  order by r.rk, p.username
$$;

-- Deletes the signed-in user's account. Cats they reported stay as "Spotter anonim";
-- their moments, likes, points, reports and private profile are removed.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'NOT_SIGNED_IN' using errcode = '42501'; end if;
  perform set_config('miaw.keep_counts', 'on', true);   -- keep anonymous like counts
  update cats set reporter = null where reporter = uid;
  begin
    update storage.objects set owner = null where owner = uid;
  exception when others then null;
  end;
  delete from auth.users where id = uid;
end $$;

create or replace function public.admin_reports()
returns table (target_type text, target_id uuid, reasons text[], n bigint, first_at timestamptz,
               hidden boolean, title text, body text, photo text, author text, cat_id uuid)
language sql stable security definer set search_path = public as $$
  select r.target_type, r.target_id, array_agg(distinct r.reason), count(*), min(r.created_at),
         coalesce(c.hidden, m.hidden, false),
         coalesce(c.nama, mc.nama, '(sudah dihapus)'),
         case when r.target_type = 'cat' then c.warna || ' · ' || c.kota else m.text end,
         case when r.target_type = 'cat' then c.photos[1] else m.photo end,
         coalesce(pc.username, pm.username),
         coalesce(c.id, m.cat_id)
  from reports r
  left join cats c     on r.target_type = 'cat' and c.id = r.target_id
  left join moments m  on r.target_type = 'moment' and m.id = r.target_id
  left join cats mc    on mc.id = m.cat_id
  left join profiles pc on pc.id = c.reporter
  left join profiles pm on pm.id = m.user_id
  where r.status = 'open' and public.is_admin()
  group by r.target_type, r.target_id, c.id, m.id, mc.nama, pc.username, pm.username
  order by count(*) desc, min(r.created_at)
$$;

create or replace function public.admin_resolve(t text, tid uuid, restore boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'ADMIN_ONLY' using errcode = '42501'; end if;
  if restore then
    if t = 'cat' then update cats set hidden = false where id = tid;
    else update moments set hidden = false where id = tid; end if;
  end if;
  update reports set status = 'resolved' where target_type = t and target_id = tid and status = 'open';
end $$;

-- Who may call what
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.is_admin(), public.week_start(), public.leaderboard_week(int) to anon, authenticated;
grant execute on function public.my_stats(), public.delete_my_account(),
                          public.admin_reports(), public.admin_resolve(text, uuid, boolean) to authenticated;

-- ---------- Photo storage ----------------------------------------------
-- Public bucket (photos are shown on the map); JPEG only, max 1 MB per file.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 1048576, array['image/jpeg'])
on conflict (id) do update set public = excluded.public,
  file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "photos: upload into your own folder" on storage.objects;
create policy "photos: upload into your own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos'
              and (storage.foldername(name))[1] in ('cats', 'moments')
              and (storage.foldername(name))[2] = auth.uid()::text
              and name ~ '\.jpg$');
drop policy if exists "photos: delete your own (admin: any)" on storage.objects;
create policy "photos: delete your own (admin: any)" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and ((storage.foldername(name))[2] = auth.uid()::text or public.is_admin()));

-- ---------- Make yourself admin (run separately, after you sign up) ----------
-- update public.profiles set is_admin = true where username = 'USERNAME_KAMU';
