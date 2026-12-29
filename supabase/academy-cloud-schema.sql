-- أكاديمية مقام القرآنية: مخطط سحابي أولي منفصل عن أي مشروع آخر.
-- شغّل هذا الملف فقط داخل مشروع Supabase مخصص للأكاديمية بعد مراجعته.
-- لا تضع service_role أو secret key في واجهة المتصفح.

create schema if not exists private;

create table if not exists public.academy_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- لا يملك العميل أي صلاحية على جدول الأدوار. تُضاف أدوار المعلمين يدويًا من لوحة موثوقة.
create table if not exists public.academy_staff_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('teacher')),
  created_at timestamptz not null default now()
);

create or replace function private.academy_is_teacher()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.academy_staff_roles r
    where r.user_id = (select auth.uid()) and r.role = 'teacher'
  );
$$;
revoke all on function private.academy_is_teacher() from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.academy_is_teacher() to authenticated;

create table if not exists public.academy_classes (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 100),
  description text not null default '',
  teacher_id uuid not null references auth.users(id) on delete restrict,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.academy_class_members (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.academy_classes(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  teacher_id uuid not null references auth.users(id) on delete restrict,
  status text not null default 'active' check (status in ('active','paused','completed')),
  joined_at timestamptz not null default now(),
  unique(class_id, student_id)
);

create table if not exists public.academy_assignments (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.academy_classes(id) on delete cascade,
  teacher_id uuid not null references auth.users(id) on delete restrict,
  title text not null check (char_length(title) between 2 and 120),
  instructions text not null default '',
  surah_name text,
  ayah_from integer,
  ayah_to integer,
  due_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  check ((ayah_from is null and ayah_to is null) or
         (ayah_from between 1 and 286 and ayah_to between ayah_from and 286))
);

create table if not exists public.academy_sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users(id) on delete cascade,
  class_id uuid references public.academy_classes(id) on delete set null,
  teacher_id uuid references auth.users(id) on delete set null,
  assignment_id uuid references public.academy_assignments(id) on delete set null,
  session_type text not null check (session_type in ('memorize','recent_review','old_review','recitation','listening')),
  surah_name text,
  ayah_from integer,
  ayah_to integer,
  duration_minutes integer not null default 0 check (duration_minutes between 0 and 600),
  student_note text not null default '',
  created_at timestamptz not null default now(),
  check ((ayah_from is null and ayah_to is null) or
         (ayah_from between 1 and 286 and ayah_to between ayah_from and 286))
);

create table if not exists public.academy_reviews (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.academy_sessions(id) on delete cascade,
  class_id uuid not null references public.academy_classes(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  teacher_id uuid not null references auth.users(id) on delete restrict,
  rubric jsonb not null default '{}'::jsonb,
  teacher_note text not null default '',
  reviewed_at timestamptz not null default now()
);

create table if not exists public.academy_attendance (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.academy_classes(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  teacher_id uuid not null references auth.users(id) on delete restrict,
  class_date date not null default current_date,
  status text not null check (status in ('present','late','absent','excused')),
  note text not null default '',
  created_at timestamptz not null default now(),
  unique(class_id, student_id, class_date)
);

create index if not exists academy_classes_teacher_idx on public.academy_classes(teacher_id);
create index if not exists academy_members_student_idx on public.academy_class_members(student_id, status);
create index if not exists academy_members_teacher_idx on public.academy_class_members(teacher_id, class_id);
create index if not exists academy_assignments_class_idx on public.academy_assignments(class_id, is_active, due_at);
create index if not exists academy_sessions_student_idx on public.academy_sessions(student_id, created_at desc);
create index if not exists academy_sessions_teacher_idx on public.academy_sessions(teacher_id, created_at desc);
create index if not exists academy_reviews_student_idx on public.academy_reviews(student_id, reviewed_at desc);
create index if not exists academy_attendance_student_idx on public.academy_attendance(student_id, class_date desc);

alter table public.academy_profiles enable row level security;
alter table public.academy_staff_roles enable row level security;
alter table public.academy_classes enable row level security;
alter table public.academy_class_members enable row level security;
alter table public.academy_assignments enable row level security;
alter table public.academy_sessions enable row level security;
alter table public.academy_reviews enable row level security;
alter table public.academy_attendance enable row level security;

revoke all on public.academy_profiles, public.academy_staff_roles,
  public.academy_classes, public.academy_class_members,
  public.academy_assignments, public.academy_sessions,
  public.academy_reviews, public.academy_attendance from anon, authenticated;

grant select on public.academy_profiles to authenticated;
grant insert(user_id, display_name) on public.academy_profiles to authenticated;
grant update(display_name) on public.academy_profiles to authenticated;
grant select on public.academy_classes to authenticated;
grant insert(title, description, teacher_id) on public.academy_classes to authenticated;
grant update(title, description, is_active) on public.academy_classes to authenticated;
grant select, delete on public.academy_class_members to authenticated;
grant insert(class_id, student_id, teacher_id) on public.academy_class_members to authenticated;
grant update(status) on public.academy_class_members to authenticated;
grant select on public.academy_assignments to authenticated;
grant insert(class_id, teacher_id, title, instructions, surah_name, ayah_from, ayah_to, due_at, is_active) on public.academy_assignments to authenticated;
grant update(title, instructions, surah_name, ayah_from, ayah_to, due_at, is_active) on public.academy_assignments to authenticated;
grant select, delete on public.academy_sessions to authenticated;
grant insert(student_id, class_id, teacher_id, assignment_id, session_type, surah_name, ayah_from, ayah_to, duration_minutes, student_note) on public.academy_sessions to authenticated;
grant select on public.academy_reviews to authenticated;
grant insert(session_id, class_id, student_id, teacher_id, rubric, teacher_note) on public.academy_reviews to authenticated;
grant update(rubric, teacher_note, reviewed_at) on public.academy_reviews to authenticated;
grant select on public.academy_attendance to authenticated;
grant insert(class_id, student_id, teacher_id, class_date, status, note) on public.academy_attendance to authenticated;
grant update(status, note, class_date) on public.academy_attendance to authenticated;

-- الملف الشخصي: الطالب يرى ويعدل اسمه فقط؛ المعلم يرى ملفات طلاب فصوله.
drop policy if exists academy_profile_select on public.academy_profiles;
create policy academy_profile_select on public.academy_profiles for select to authenticated
using (
  user_id = (select auth.uid()) or exists (
    select 1 from public.academy_class_members m
    where m.student_id = academy_profiles.user_id
      and m.teacher_id = (select auth.uid()) and m.status = 'active'
  )
);
drop policy if exists academy_profile_insert on public.academy_profiles;
create policy academy_profile_insert on public.academy_profiles for insert to authenticated
with check (user_id = (select auth.uid()));
drop policy if exists academy_profile_update on public.academy_profiles;
create policy academy_profile_update on public.academy_profiles for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

-- جدول الأدوار لا يُمنح أي صلاحية مباشرة للعميل؛ التعيين من مشرف قاعدة البيانات فقط.
-- لا توجد سياسة وصول للطالب أو المعلم على academy_staff_roles.

drop policy if exists academy_class_select on public.academy_classes;
create policy academy_class_select on public.academy_classes for select to authenticated
using (
  teacher_id = (select auth.uid()) or exists (
    select 1 from public.academy_class_members m
    where m.class_id = academy_classes.id
      and m.student_id = (select auth.uid()) and m.status = 'active'
  )
);
drop policy if exists academy_class_insert on public.academy_classes;
create policy academy_class_insert on public.academy_classes for insert to authenticated
with check (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()));
drop policy if exists academy_class_update on public.academy_classes;
create policy academy_class_update on public.academy_classes for update to authenticated
using (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()))
with check (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()));

-- العضوية لا يستطيع الطالب إضافتها بنفسه؛ المعلم يضيف الطالب إلى فصله.
drop policy if exists academy_member_select on public.academy_class_members;
create policy academy_member_select on public.academy_class_members for select to authenticated
using (student_id = (select auth.uid()) or teacher_id = (select auth.uid()));
drop policy if exists academy_member_insert on public.academy_class_members;
create policy academy_member_insert on public.academy_class_members for insert to authenticated
with check (
  teacher_id = (select auth.uid())
  and (select private.academy_is_teacher())
  and exists (select 1 from public.academy_classes c
              where c.id = class_id and c.teacher_id = (select auth.uid()))
);
drop policy if exists academy_member_update on public.academy_class_members;
create policy academy_member_update on public.academy_class_members for update to authenticated
using (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()))
with check (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()));
drop policy if exists academy_member_delete on public.academy_class_members;
create policy academy_member_delete on public.academy_class_members for delete to authenticated
using (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()));

drop policy if exists academy_assignment_select on public.academy_assignments;
create policy academy_assignment_select on public.academy_assignments for select to authenticated
using (
  teacher_id = (select auth.uid()) or exists (
    select 1 from public.academy_class_members m
    where m.class_id = academy_assignments.class_id
      and m.student_id = (select auth.uid()) and m.status = 'active'
  )
);
drop policy if exists academy_assignment_insert on public.academy_assignments;
create policy academy_assignment_insert on public.academy_assignments for insert to authenticated
with check (
  teacher_id = (select auth.uid()) and (select private.academy_is_teacher())
  and exists (select 1 from public.academy_classes c
              where c.id = class_id and c.teacher_id = (select auth.uid()))
);
drop policy if exists academy_assignment_update on public.academy_assignments;
create policy academy_assignment_update on public.academy_assignments for update to authenticated
using (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()))
with check (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()));

-- الطالب يكتب سجلاته فقط. إن كانت الجلسة مرتبطة بفصل، يجب أن يكون عضوًا فيه.
drop policy if exists academy_session_select on public.academy_sessions;
create policy academy_session_select on public.academy_sessions for select to authenticated
using (student_id = (select auth.uid()) or teacher_id = (select auth.uid()));
drop policy if exists academy_session_insert on public.academy_sessions;
create policy academy_session_insert on public.academy_sessions for insert to authenticated
with check (
  student_id = (select auth.uid()) and (
    (class_id is null and teacher_id is null) or exists (
      select 1 from public.academy_class_members m
      where m.class_id = academy_sessions.class_id
        and m.student_id = (select auth.uid())
        and m.teacher_id = academy_sessions.teacher_id
        and m.status = 'active'
    )
  ) and (assignment_id is null or exists (
    select 1 from public.academy_assignments a
    where a.id = academy_sessions.assignment_id and a.class_id = academy_sessions.class_id
  ))
);
drop policy if exists academy_session_delete on public.academy_sessions;
create policy academy_session_delete on public.academy_sessions for delete to authenticated
using (student_id = (select auth.uid()));

-- تقييمات المعلم لا ينشئها إلا المعلم المرتبط بالطالب والفصل.
drop policy if exists academy_review_select on public.academy_reviews;
create policy academy_review_select on public.academy_reviews for select to authenticated
using (student_id = (select auth.uid()) or teacher_id = (select auth.uid()));
drop policy if exists academy_review_insert on public.academy_reviews;
create policy academy_review_insert on public.academy_reviews for insert to authenticated
with check (
  teacher_id = (select auth.uid()) and (select private.academy_is_teacher())
  and exists (select 1 from public.academy_class_members m
              where m.class_id = academy_reviews.class_id
                and m.student_id = academy_reviews.student_id
                and m.teacher_id = (select auth.uid()) and m.status = 'active')
  and exists (select 1 from public.academy_sessions s
              where s.id = academy_reviews.session_id
                and s.student_id = academy_reviews.student_id
                and s.class_id = academy_reviews.class_id
                and s.teacher_id = academy_reviews.teacher_id)
);
drop policy if exists academy_review_update on public.academy_reviews;
create policy academy_review_update on public.academy_reviews for update to authenticated
using (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()))
with check (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()));

drop policy if exists academy_attendance_select on public.academy_attendance;
create policy academy_attendance_select on public.academy_attendance for select to authenticated
using (student_id = (select auth.uid()) or teacher_id = (select auth.uid()));
drop policy if exists academy_attendance_insert on public.academy_attendance;
create policy academy_attendance_insert on public.academy_attendance for insert to authenticated
with check (
  teacher_id = (select auth.uid()) and (select private.academy_is_teacher())
  and exists (select 1 from public.academy_class_members m
              where m.class_id = academy_attendance.class_id
                and m.student_id = academy_attendance.student_id
                and m.teacher_id = (select auth.uid()) and m.status = 'active')
);
drop policy if exists academy_attendance_update on public.academy_attendance;
create policy academy_attendance_update on public.academy_attendance for update to authenticated
using (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()))
with check (teacher_id = (select auth.uid()) and (select private.academy_is_teacher()));

-- Bootstrap teacher only after creating the user through Supabase Auth:
-- insert into public.academy_staff_roles(user_id, role)
-- values ('REPLACE-WITH-AUTH-USER-UUID', 'teacher');
