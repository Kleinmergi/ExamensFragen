import { z } from 'zod';

import { statuses } from './types';

export const questionSchema = z.object({
  title: z.string().min(12).max(160),
  body: z.string().min(30).max(20_000),
  subjectId: z.string().uuid().or(z.string().min(1)),
  topicId: z.string().uuid().or(z.string().min(1)),
  tags: z.array(z.string().min(1).max(32)).max(8),
  status: z.enum(statuses).default('open'),
  priority: z.enum(['normal', 'wichtig', 'dringend']).default('normal'),
  difficulty: z.enum(['Grundlagen', 'mittel', 'anspruchsvoll', 'Examensniveau']),
  examYear: z.coerce
    .number()
    .int()
    .min(1990)
    .max(new Date().getFullYear() + 1)
    .optional(),
  source: z.string().max(120).optional(),
});

export const allowedFiles = {
  'image/png': 10,
  'image/jpeg': 10,
  'image/webp': 10,
  'application/pdf': 20,
  'audio/webm': 15,
  'audio/mp4': 15,
  'audio/mpeg': 15,
} as const;

type UploadCandidate = {
  type: string;
  size: number;
};

type UploadValidationResult =
  | { ok: true }
  | {
      ok: false;
      error: string;
    };

export function validateUpload(file: UploadCandidate): UploadValidationResult {
  const limit = allowedFiles[file.type as keyof typeof allowedFiles];

  if (!limit) {
    return { ok: false, error: 'Nicht unterstützter Dateityp' };
  }

  if (file.size > limit * 1024 * 1024) {
    return { ok: false, error: `Datei überschreitet ${limit} MB` };
  }

  return { ok: true };
}

export function parseMentions(text: string) {
  const matches = text.match(/(^|\s)@([\p{L}\p{N}._-]{2,40})/gu) ?? [];
  const displayNames = matches.map((match) => match.trim().slice(1));

  return Array.from(new Set(displayNames));
}

export function canChangeStatus(
  userId: string,
  question: { authorId: string; assigneeId?: string | null },
  roles: string[],
) {
  return (
    question.authorId === userId ||
    question.assigneeId === userId ||
    roles.includes('moderator') ||
    roles.includes('admin')
  );
}
