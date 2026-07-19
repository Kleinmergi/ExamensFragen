import { MarkdownEditor } from '@/components/MarkdownEditor';
import { VoiceRecorder } from '@/components/VoiceRecorder';
import { questions } from '@/lib/sample-data';
import { statusLabels } from '@/lib/types';

export default function QuestionDetail({ params }: { params: { id: string } }) {
  const question = questions.find((item) => item.id === params.id) ?? questions[0];

  return (
    <div className="space-y-4">
      <article className="card">
        <div className="flex flex-wrap gap-2">
          <span className="badge">{statusLabels[question.status]}</span>
          <span className="badge">{question.priority}</span>
          <span className="badge">{question.subject}</span>
          <span className="badge">{question.topic}</span>
        </div>

        <h1 className="mt-3 text-3xl font-bold">{question.title}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          {question.body}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button className="btn">Abonnieren</button>
          <button className="btn">Ich arbeite daran</button>
          <button className="rounded-xl border px-4 py-2">Melden</button>
        </div>
      </article>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Chronologischer Verlauf</h2>

        <div className="card border-green-300">
          <p className="text-sm text-green-700">Akzeptierte Antwort</p>
          <p>
            Der Satz von Rice gilt für nicht-triviale semantische Eigenschaften
            partiell berechenbarer Funktionen.
          </p>
          <button className="mt-3 rounded-xl border px-3 py-2">
            Als Lösung akzeptieren
          </button>
        </div>

        <div className="card text-sm text-slate-500">
          System: Anna hat die Bearbeitung übernommen.
        </div>
        <div className="card">
          Rückfrage: Ist die Eigenschaft extensional formuliert?
        </div>
      </section>

      <MarkdownEditor label="Antwort oder Diskussionsbeitrag" />
      <VoiceRecorder />
      <button className="btn">Beitrag senden</button>
    </div>
  );
}
