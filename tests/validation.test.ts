import { describe, expect, it } from 'vitest';

import {
  canChangeStatus,
  parseMentions,
  questionSchema,
  validateUpload,
} from '@/lib/validation';

describe('core validation', () => {
  it('validates questions', () => {
    const result = questionSchema.safeParse({
      title: 'Wann darf der Satz von Rice angewendet werden?',
      body: 'Ausführliche Beschreibung mit genügend fachlichem Kontext.',
      subjectId: 'ti',
      topicId: 'rice',
      tags: ['rice'],
      difficulty: 'Examensniveau',
    });

    expect(result.success).toBe(true);
  });

  it('checks uploads', () => {
    expect(validateUpload({ type: 'image/png', size: 9 * 1024 * 1024 }).ok).toBe(
      true,
    );
    expect(validateUpload({ type: 'application/x-msdownload', size: 1 }).ok).toBe(
      false,
    );
  });

  it('parses mentions uniquely', () => {
    expect(parseMentions('Hallo @Anna und @Anna @Ben')).toEqual(['Anna', 'Ben']);
  });

  it('checks status permission', () => {
    expect(canChangeStatus('u1', { authorId: 'u2', assigneeId: 'u1' }, [])).toBe(
      true,
    );
    expect(canChangeStatus('u3', { authorId: 'u2' }, ['moderator'])).toBe(true);
    expect(canChangeStatus('u3', { authorId: 'u2' }, [])).toBe(false);
  });
});
