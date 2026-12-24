-- SafeLife: bảng và chính sách RLS trên Supabase.
-- Chạy lại được nhiều lần. Đã áp dụng qua migration "create_profiles".
--
-- Học sinh đăng ký bằng tên đăng nhập + mật khẩu, không thu email thật.
-- Trình duyệt đổi tên đăng nhập thành email nội bộ "<tên>@safelife.invalid"
-- (tên miền .invalid không bao giờ nhận thư, RFC 2606).
-- Cần TẮT "Confirm email" ở Authentication > Sign In / Providers > Email.

create table if not exists public.profiles (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  username    text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  age_group   text not null check (age_group in ('10_12', '13_15', '16_plus')),
  -- Với em dưới 13 tuổi: thời điểm em xác nhận bố mẹ hoặc thầy cô đã đồng ý.
  consent_at  timestamptz,
  points      integer not null default 0 check (points >= 0),
  badges      jsonb not null default '[]'::jsonb,
  skills      jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Không có chính sách insert/delete: hồ sơ do trigger tạo, xóa theo tài khoản.
-- Học sinh không tự đổi tên đăng nhập, nhóm tuổi, thời điểm đồng ý.
revoke update on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (points, badges, skills) on public.profiles to authenticated;

-- Tạo hồ sơ ngay khi tài khoản được tạo, từ metadata gửi lúc đăng ký.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  age  text  := meta ->> 'age_group';
begin
  if age = '10_12' and coalesce((meta ->> 'consent')::boolean, false) is not true then
    raise exception 'consent_required';
  end if;

  insert into public.profiles (user_id, username, age_group, consent_at)
  values (
    new.id,
    meta ->> 'username',
    age,
    case when age = '10_12' then now() end
  );
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ===== Tiến độ và lượt chơi (migration "create_progress_attempts") =====
-- Chỉ lưu mã (kết thúc, lựa chọn, nhãn hành vi, lý do), không lưu chữ em gõ.

create table if not exists public.progress (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  scenario_id text not null check (scenario_id ~ '^[a-z0-9_]{1,40}$'),
  endings     text[] not null default '{}',
  plays       integer not null default 0 check (plays >= 0),
  completed   boolean not null default false,
  updated_at  timestamptz not null default now(),
  primary key (user_id, scenario_id)
);

create table if not exists public.attempts (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  scenario_id text not null check (scenario_id ~ '^[a-z0-9_]{1,40}$'),
  ending_id   text not null check (ending_id ~ '^[a-z0-9_]{1,40}$'),
  choices     text[] not null default '{}',
  tags        text[] not null default '{}',
  good_tags   text[] not null default '{}',
  reason_code text check (reason_code ~ '^[a-z0-9_]{1,40}$'),
  first_play  boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists attempts_user_idx on public.attempts (user_id, scenario_id);

alter table public.progress enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "progress_select_own" on public.progress;
create policy "progress_select_own" on public.progress for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "progress_insert_own" on public.progress;
create policy "progress_insert_own" on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "progress_update_own" on public.progress;
create policy "progress_update_own" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "attempts_select_own" on public.attempts;
create policy "attempts_select_own" on public.attempts for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "attempts_insert_own" on public.attempts;
create policy "attempts_insert_own" on public.attempts for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "attempts_update_own" on public.attempts;
create policy "attempts_update_own" on public.attempts for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on public.progress, public.attempts from anon;
revoke update on public.attempts from authenticated;
grant update (reason_code) on public.attempts to authenticated;

-- DATA-3: em tự xóa toàn bộ dữ liệu của mình. Linter Supabase cảnh báo
-- "security definer gọi được bởi authenticated": chủ ý, hàm chỉ xóa auth.uid().
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not_authenticated';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ===== Ghi kết thúc một lệnh, chống ghi trùng (migration "record_attempt_rpc", "record_attempt_idempotent") =====
-- Trình duyệt chỉ gửi phần CỘNG THÊM (điểm, huy hiệu mới, kỹ năng); cơ sở dữ liệu tự cộng dồn,
-- nên dữ liệu cũ không bị ghi đè. p_client_id do trình duyệt tạo cho mỗi kết thúc:
-- gửi lại (hàng chờ khi mất mạng, Chrome gửi lại yêu cầu keepalive khi rời trang) thì không cộng lần nữa.

alter table public.attempts add column if not exists client_id uuid;
create unique index if not exists attempts_client_id_uidx on public.attempts (user_id, client_id);

create or replace function public.record_attempt(
  p_client_id uuid, p_scenario text, p_ending text, p_choices text[], p_tags text[], p_good_tags text[],
  p_first_play boolean, p_gain integer, p_completed boolean, p_badges text[], p_skills jsonb
) returns bigint
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_id bigint;
  v_uid uuid := auth.uid();
  v_skills jsonb;
  k text;
begin
  if v_uid is null then raise exception 'not_authenticated'; end if;
  if p_gain < 0 or p_gain > 100 then raise exception 'bad_gain'; end if;

  insert into public.attempts (user_id, client_id, scenario_id, ending_id, choices, tags, good_tags, first_play)
  values (v_uid, p_client_id, p_scenario, p_ending, coalesce(p_choices, '{}'), coalesce(p_tags, '{}'), coalesce(p_good_tags, '{}'), p_first_play)
  on conflict (user_id, client_id) do nothing
  returning id into v_id;

  if v_id is null then
    select id into v_id from public.attempts where user_id = v_uid and client_id = p_client_id;
    return v_id;
  end if;

  insert into public.progress as g (user_id, scenario_id, endings, plays, completed, updated_at)
  values (v_uid, p_scenario, array[p_ending], 1, p_completed, now())
  on conflict (user_id, scenario_id) do update set
    endings = case when p_ending = any (g.endings) then g.endings else g.endings || p_ending end,
    plays = g.plays + 1,
    completed = g.completed or p_completed,
    updated_at = now();

  select coalesce(skills, '{}'::jsonb) into v_skills from public.profiles where user_id = v_uid;
  for k in select jsonb_object_keys(coalesce(p_skills, '{}'::jsonb)) loop
    v_skills := jsonb_set(v_skills, array[k], jsonb_build_array(
      coalesce((v_skills -> k ->> 0)::int, 0) + coalesce((p_skills -> k ->> 0)::int, 0),
      coalesce((v_skills -> k ->> 1)::int, 0) + coalesce((p_skills -> k ->> 1)::int, 0)));
  end loop;

  update public.profiles set
    points = points + p_gain,
    badges = (select coalesce(jsonb_agg(distinct b), '[]'::jsonb)
              from (select jsonb_array_elements_text(badges) b union select unnest(coalesce(p_badges, '{}'))) x),
    skills = v_skills
  where user_id = v_uid;

  return v_id;
end;
$$;
revoke execute on function public.record_attempt(uuid, text, text, text[], text[], text[], boolean, integer, boolean, text[], jsonb) from public, anon;
grant execute on function public.record_attempt(uuid, text, text, text[], text[], text[], boolean, integer, boolean, text[], jsonb) to authenticated;
