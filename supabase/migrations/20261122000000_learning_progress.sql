create table public.learning_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  event_id text not null check (length(event_id) between 1 and 512),
  recorded_at timestamptz not null,
  lesson_id text,
  minutes integer,
  section_id text,
  score integer,
  correct integer,
  total integer,
  primary key (user_id, event_id),
  check (
    (lesson_id is not null and minutes is not null and minutes >= 0
      and section_id is null and score is null and correct is null and total is null)
    or
    (lesson_id is null and minutes is null
      and section_id is not null and score is not null and score between 0 and 100
      and total is not null and total > 0 and correct is not null and correct between 0 and total)
  )
);

alter table public.learning_progress enable row level security;

revoke all on table public.learning_progress from public, anon, authenticated;
grant select, insert on table public.learning_progress to authenticated;

create policy "Read own learning progress"
  on public.learning_progress for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Insert own learning progress"
  on public.learning_progress for insert to authenticated
  with check ((select auth.uid()) = user_id);
