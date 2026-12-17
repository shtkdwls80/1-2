-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run
create table if not exists books (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  rating int not null default 3 check (rating between 1 and 5),
  content text not null,
  created_at timestamptz not null default now()
);

-- 과제 범위상 권한 설정은 필수가 아니므로 RLS를 꺼서 누구나 CRUD 가능하게 둡니다.
alter table books disable row level security;
grant all on books to anon;
grant usage, select on all sequences in schema public to anon;
