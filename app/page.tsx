import Link from 'next/link';

import { questions } from '@/lib/sample-data';
import { statusLabels } from '@/lib/types';

const stats = [
  { label: 'Offene Fragen', value: 12 },
  { label: 'Heute beantwortet', value: 4 },
  { label: 'Gelöste Fragen', value: 38 },
  { label: 'Eigene offene Fragen', value: 2 },
] as const;

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="card bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-950">
        <h1 className="text-4xl font-bold">
          Gemeinsam fürs Informatik-Staatsexamen lernen
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Fragen, Ticketverlauf, Chat, Kanban, Anhänge und Sprachnachrichten in
          einer sicheren Supabase-App.
        </p>
        <div className="mt-5 flex gap-3">
          <Link className="btn" href="/questions/new">
            Frage erstellen
          </Link>
          <Link className="rounded-xl border px-4 py-2" href="/kanban">
            Kanban öffnen
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {stats.map(({ label, value }) => (
          <div className="card" key={label}>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-3">
        {questions.map((question) => (
          <Link
            className="card hover:border-blue-400"
            href={`/questions/${question.id}`}
            key={question.id}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge">{statusLabels[question.status]}</span>
              <span className="badge">{question.subject}</span>
              <span className="badge">{question.examYear}</span>
            </div>
            <h2 className="mt-2 text-xl font-semibold">{question.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {question.answers} Antworten · {question.votes} Stimmen ·{' '}
              {question.author}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
