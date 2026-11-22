begin;

-- Keep each submitted answer sheet and its score in the same atomic insert.
alter table public.learning_progress add column quiz_details jsonb
  check (quiz_details is null or (section_id is not null and jsonb_typeof(quiz_details) = 'object'
    and quiz_details ?& array['quizId', 'version', 'answers']
    and jsonb_typeof(quiz_details->'answers') = 'array'));

create table public.lesson_checkpoints (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null,
  screen_id text not null,
  updated_at timestamptz not null,
  primary key (user_id, lesson_id)
);

alter table public.lesson_checkpoints enable row level security;
revoke all on public.lesson_checkpoints from public, anon, authenticated;
grant select, insert, update on public.lesson_checkpoints to authenticated;
create policy "Manage own lesson checkpoints" on public.lesson_checkpoints
  for all to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- A delayed offline write must preserve a newer position from another device.
create function public.keep_newest_lesson_checkpoint() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.updated_at < old.updated_at then return null; end if;
  return new;
end;
$$;
create trigger keep_newest_lesson_checkpoint before update on public.lesson_checkpoints
  for each row execute function public.keep_newest_lesson_checkpoint();

commit;
