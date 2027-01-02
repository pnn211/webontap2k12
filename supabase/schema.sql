-- Schema Supabase cho web "2K12 ÔN THI TUYỂN SINH VÀO 10 TPHCM"
-- Dán toàn bộ nội dung này vào Supabase Dashboard -> SQL Editor -> Run.

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null,
  class_name text default '10C09',
  role text not null default 'student' check (role in ('student', 'teacher')),
  visit_count int not null default 0,
  last_seen_at timestamptz,
  created_at timestamptz default now()
);

-- Migration an toàn cho bảng profiles đã tạo trước đó
alter table profiles add column if not exists visit_count int not null default 0;
alter table profiles add column if not exists last_seen_at timestamptz;

create table if not exists decks (
  id text primary key,
  title text not null,
  topic text not null,
  description text,
  created_at timestamptz default now()
);

create table if not exists flashcards (
  id text primary key,
  deck_id text references decks(id) on delete cascade,
  term text not null,
  phonetic text,
  part_of_speech text,
  meaning text not null,
  example text,
  position int default 0
);

create table if not exists flashcard_progress (
  user_id uuid references auth.users(id) on delete cascade,
  card_id text not null,
  status text not null check (status in ('learning', 'mastered')),
  updated_at timestamptz default now(),
  primary key (user_id, card_id)
);

create table if not exists questions (
  id text primary key,
  subject text not null check (subject in ('toan', 'anh')),
  category text not null, -- bai_1..bai_7 | vocabulary | pronunciation | stress | grammar
  difficulty text not null default 'medium' check (difficulty in ('easy', 'medium', 'hard')),
  qtype text not null check (qtype in ('mcq', 'essay')),
  points numeric(3,1) default 1.0,
  prompt text not null,
  options jsonb,
  correct_index int,
  solution text not null,
  hint text,
  created_at timestamptz default now()
);

create table if not exists exams (
  id text primary key,
  subject text not null check (subject in ('toan', 'anh')),
  exam_kind text not null default 'mock_60' check (exam_kind in ('practice', 'mock_60')),
  title text not null,
  description text,
  duration_minutes int default 60,
  question_ids text[] not null default '{}',
  is_published boolean default true,
  created_at timestamptz default now()
);

create table if not exists exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  exam_id text not null,
  exam_title text not null,
  subject text not null,
  score numeric(5,2) not null,
  correct_count int not null,
  total_count int not null,
  wrong_question_ids text[] default '{}',
  duration_seconds int default 0,
  created_at timestamptz default now()
);

create table if not exists community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  author_email text,
  anonymous boolean default false,
  title text not null,
  body text not null,
  tag text not null default 'Toán',
  likes_count int default 0,
  pinned boolean default false,
  hidden boolean default false,
  reported boolean default false,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz default now()
);

create table if not exists community_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references community_posts(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  body text not null,
  created_at timestamptz default now()
);

-- Bật RLS (Row Level Security)
alter table profiles enable row level security;
alter table decks enable row level security;
alter table flashcards enable row level security;
alter table flashcard_progress enable row level security;
alter table questions enable row level security;
alter table exams enable row level security;
alter table exam_attempts enable row level security;
alter table community_posts enable row level security;
alter table community_comments enable row level security;

-- Helper check teacher
create or replace function is_teacher() returns boolean as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'teacher');
$$ language sql security definer;

-- Ghi nhận lượt truy cập & thời gian truy cập gần nhất cho tài khoản đang đăng nhập
create or replace function record_my_visit() returns void as $$
  update profiles
  set visit_count = coalesce(visit_count, 0) + 1,
      last_seen_at = now()
  where id = auth.uid();
$$ language sql security definer;

-- Protect profiles.role and visit_count from client-side privilege escalation
create or replace function public.protect_profile_role()
returns trigger as $$
begin
  if current_user in ('postgres', 'supabase_admin') or auth.role() = 'service_role' then
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.role := 'student';
    new.visit_count := 0;
  elsif tg_op = 'UPDATE' then
    if new.role is distinct from old.role then
      raise exception 'Permission denied: cannot modify role' using errcode = '42501';
    end if;
    if new.visit_count is distinct from old.visit_count then
      new.visit_count := old.visit_count;
    end if;
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_protect_profile_role on profiles;
create trigger trg_protect_profile_role
  before insert or update on profiles
  for each row execute function public.protect_profile_role();

-- Policies
create policy "Users view own profile or teacher views all" on profiles
  for select using (id = auth.uid() or is_teacher());
create policy "Users insert own profile" on profiles
  for insert with check (id = auth.uid() and role = 'student');
create policy "Users update own profile" on profiles
  for update using (id = auth.uid())
  with check (
    id = auth.uid()
    and role = (select p.role from profiles p where p.id = auth.uid())
  );

create policy "Anyone can read decks" on decks for select using (true);
create policy "Teacher manages decks" on decks for all using (is_teacher());

create policy "Anyone can read flashcards" on flashcards for select using (true);
create policy "Teacher manages flashcards" on flashcards for all using (is_teacher());

create policy "Own flashcard progress" on flashcard_progress
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Teacher views all flashcard progress" on flashcard_progress
  for select using (is_teacher());
create policy "Teacher deletes any flashcard progress" on flashcard_progress
  for delete using (is_teacher());

create policy "Anyone can read questions" on questions for select using (true);
create policy "Teacher manages questions" on questions for all using (is_teacher());

create policy "Anyone can read published exams" on exams for select using (is_published = true or is_teacher());
create policy "Teacher manages exams" on exams for all using (is_teacher());

create policy "Users view own attempts or teacher views all" on exam_attempts
  for select using (user_id = auth.uid() or is_teacher());
create policy "Users insert own attempts" on exam_attempts
  for insert with check (user_id = auth.uid());
create policy "Users update own attempts" on exam_attempts
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Users delete own attempts" on exam_attempts
  for delete using (user_id = auth.uid());
create policy "Teacher deletes any attempts" on exam_attempts
  for delete using (is_teacher());

-- RPC to clear all study data for every admin/teacher account
create or replace function public.clear_all_admin_study_data()
returns void as $$
begin
  if auth.uid() is null or not public.is_teacher() then
    raise exception 'Permission denied' using errcode = '42501';
  end if;
  delete from public.exam_attempts
  where user_id in (select id from public.profiles where role = 'teacher');
  delete from public.flashcard_progress
  where user_id in (select id from public.profiles where role = 'teacher');
  delete from public.daily_study_logs
  where user_id in (select id from public.profiles where role = 'teacher');
end;
$$ language plpgsql security definer;

revoke execute on function public.clear_all_admin_study_data() from anon;

-- Daily study time logs (synced every ~30s while studying on any page)
create table if not exists daily_study_logs (
  user_id uuid references profiles(id) on delete cascade not null,
  date_key text not null,
  active_seconds int default 0 not null,
  updated_at timestamptz default now() not null,
  primary key (user_id, date_key)
);

alter table daily_study_logs enable row level security;

create policy "Own daily study logs" on daily_study_logs
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Teacher views all daily study logs" on daily_study_logs
  for select using (is_teacher());
create policy "Teacher deletes any daily study logs" on daily_study_logs
  for delete using (is_teacher());

create or replace function public.upsert_daily_study_seconds(p_date_key text, p_add_seconds int)
returns void as $$
begin
  if auth.uid() is null or p_add_seconds <= 0 then
    return;
  end if;
  insert into public.daily_study_logs (user_id, date_key, active_seconds, updated_at)
  values (auth.uid(), p_date_key, p_add_seconds, now())
  on conflict (user_id, date_key) do update
    set active_seconds = public.daily_study_logs.active_seconds + excluded.active_seconds,
        updated_at = now();
end;
$$ language plpgsql security definer;

create policy "Anyone can read approved community posts" on community_posts
  for select using (status = 'approved' and not hidden or user_id = auth.uid() or is_teacher());
create policy "Auth users create posts" on community_posts for insert with check (auth.uid() is not null);
create policy "Teacher manages community posts" on community_posts
  for update using (is_teacher()) with check (is_teacher());
create policy "Teacher deletes community posts" on community_posts
  for delete using (is_teacher());

create policy "Anyone can read comments" on community_comments for select using (true);
create policy "Auth users create comments" on community_comments for insert with check (auth.uid() is not null);
