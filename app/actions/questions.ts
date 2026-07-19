'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { createSupabaseServerClient } from '@/lib/supabase-server';
import { questionSchema } from '@/lib/validation';

function parseTags(rawTags: FormDataEntryValue | null) {
  if (typeof rawTags !== 'string') {
    return [];
  }

  return rawTags
    .split(',')
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 8);
}

export async function createQuestion(formData: FormData) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?error=authentication-required');
  }

  const parsed = questionSchema.safeParse({
    title: formData.get('title'),
    body: formData.get('body'),
    subjectId: formData.get('subjectId'),
    topicId: formData.get('topicId'),
    tags: parseTags(formData.get('tags')),
    priority: formData.get('priority') ?? 'normal',
    difficulty: formData.get('difficulty'),
    examYear: formData.get('examYear') || undefined,
    source: formData.get('source') || undefined,
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? 'Ungültige Eingabe.');
  }

  const { data: question, error } = await supabase
    .from('questions')
    .insert({
      author_id: user.id,
      title: parsed.data.title,
      body: parsed.data.body,
      // The static MVP form uses human-readable subject/topic IDs until the
      // dynamic Supabase-backed taxonomy selector is wired in the next pass.
      priority: parsed.data.priority,
      difficulty: parsed.data.difficulty,
      exam_year: parsed.data.examYear,
      source_ref: parsed.data.source,
    })
    .select('id')
    .single();

  if (error || !question) {
    throw new Error(error?.message ?? 'Die Frage konnte nicht gespeichert werden.');
  }

  revalidatePath('/');
  revalidatePath('/kanban');
  redirect(`/questions/${question.id}`);
}
