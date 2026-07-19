-- Storage buckets and workflow helpers for the ExamensFragen MVP.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('question-images', 'question-images', false, 10485760, array['image/png','image/jpeg','image/webp']),
  ('question-documents', 'question-documents', false, 20971520, array['application/pdf']),
  ('voice-messages', 'voice-messages', false, 15728640, array['audio/webm','audio/mp4','audio/mpeg']),
  ('profile-images', 'profile-images', false, 5242880, array['image/png','image/jpeg','image/webp'])
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_touch_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

create trigger questions_touch_updated_at
before update on public.questions
for each row execute function public.touch_updated_at();

create trigger answers_touch_updated_at
before update on public.answers
for each row execute function public.touch_updated_at();

create trigger reports_touch_updated_at
before update on public.reports
for each row execute function public.touch_updated_at();

create or replace function public.set_accepted_answer(answer_id_to_accept uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  selected_answer answers%rowtype;
  selected_question questions%rowtype;
begin
  select * into selected_answer from answers where id = answer_id_to_accept and deleted_at is null;

  if selected_answer.id is null then
    raise exception 'answer_not_found';
  end if;

  select * into selected_question from questions where id = selected_answer.question_id and deleted_at is null;

  if selected_question.id is null then
    raise exception 'question_not_found';
  end if;

  if selected_question.author_id <> auth.uid() and not is_mod() then
    raise exception 'not_allowed';
  end if;

  update answers set is_accepted = false where question_id = selected_question.id;
  update answers set is_accepted = true where id = selected_answer.id;
  update questions
  set accepted_answer_id = selected_answer.id,
      status = 'solved',
      last_activity_at = now()
  where id = selected_question.id;

  insert into discussion_entries(question_id, answer_id, author_id, kind, body)
  values(selected_question.id, selected_answer.id, auth.uid(), 'system', 'Der Fragesteller hat diese Antwort als Lösung akzeptiert.');
end;
$$;

create policy storage_authenticated_read_question_images
on storage.objects for select to authenticated
using (bucket_id in ('question-images','question-documents','voice-messages','profile-images'));

create policy storage_owner_insert_private_files
on storage.objects for insert to authenticated
with check (
  bucket_id in ('question-images','question-documents','voice-messages','profile-images')
  and owner = auth.uid()
);

create policy storage_owner_update_private_files
on storage.objects for update to authenticated
using (owner = auth.uid() or public.is_mod())
with check (owner = auth.uid() or public.is_mod());

create policy storage_owner_delete_private_files
on storage.objects for delete to authenticated
using (owner = auth.uid() or public.is_mod());
