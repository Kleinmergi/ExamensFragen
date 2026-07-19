'use client';

import { DndContext } from '@dnd-kit/core';

import { questions } from '@/lib/sample-data';
import { statusLabels } from '@/lib/types';

const visibleColumns = ['open', 'in_progress', 'answered', 'solved'] as const;
const sortOptions = ['Aktualität', 'Stimmen', 'Priorität'] as const;

export default function Kanban() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Kanban</h1>

      <div className="grid gap-3 card md:grid-cols-5">
        <input className="input" placeholder="Suche" />
        <input className="input" placeholder="Fach" />
        <input className="input" placeholder="Tag" />
        <input className="input" placeholder="Prüfungsjahr" />
        <select className="input">
          {sortOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <DndContext
        onDragEnd={() =>
          alert('Statusänderung würde optimistisch gespeichert; Undo ist vorgesehen.')
        }
      >
        <div className="grid gap-4 md:grid-cols-4">
          {visibleColumns.map((column) => (
            <section className="min-h-96 card" key={column}>
              <h2 className="font-semibold">{statusLabels[column]}</h2>
              <div className="mt-3 space-y-3">
                {questions
                  .filter((question) => question.status === column)
                  .map((question) => (
                    <div className="rounded-xl border p-3" key={question.id}>
                      <p className="font-medium">{question.title}</p>
                      <p className="text-xs text-slate-500">
                        {question.topic} · {question.priority}
                      </p>
                    </div>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </DndContext>
    </div>
  );
}
