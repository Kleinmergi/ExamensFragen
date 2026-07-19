import { createQuestion } from '@/app/actions/questions';
import { FileDropzone } from '@/components/FileDropzone';
import { MarkdownEditor } from '@/components/MarkdownEditor';
import { VoiceRecorder } from '@/components/VoiceRecorder';
import { subjects } from '@/lib/types';

const priorities = ['normal', 'wichtig', 'dringend'] as const;
const difficulties = [
  'Grundlagen',
  'mittel',
  'anspruchsvoll',
  'Examensniveau',
] as const;

export default function NewQuestion() {
  return (
    <form action={createQuestion} className="space-y-4">
      <h1 className="text-3xl font-bold">Neue Frage</h1>

      <div className="grid gap-3 card md:grid-cols-2">
        <input className="input md:col-span-2" name="title" placeholder="Titel" />

        <select className="input" name="subjectId">
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>

        <select className="input" name="topicId">
          {subjects.flatMap((subject) =>
            subject.topics.map((topic) => (
              <option key={`${subject.id}-${topic}`} value={topic}>
                {topic}
              </option>
            )),
          )}
        </select>

        <input className="input" name="tags" placeholder="Tags, kommagetrennt" />
        <input className="input" name="examYear" placeholder="Prüfungsjahr" />
        <input className="input" name="source" placeholder="Quelle / Aufgabennummer" />

        <select className="input" name="priority">
          {priorities.map((priority) => (
            <option key={priority}>{priority}</option>
          ))}
        </select>

        <select className="input" name="difficulty">
          {difficulties.map((difficulty) => (
            <option key={difficulty}>{difficulty}</option>
          ))}
        </select>
      </div>

      <MarkdownEditor label="Ausführliche Beschreibung" name="body" />
      <FileDropzone />
      <VoiceRecorder />

      <button className="btn" type="submit">
        Ähnliche Fragen prüfen und veröffentlichen
      </button>
    </form>
  );
}
