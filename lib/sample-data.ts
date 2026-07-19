import type { Question } from './types';

const titles = [
  'Wann darf der Satz von Rice angewendet werden?',
  'Wie funktioniert eine many-one-Reduktion?',
  'Ist diese Abhängigkeit in der dritten Normalform?',
  'Warum liefert Dijkstra bei negativen Kanten falsche Ergebnisse?',
  'Wie wird eine Schleife im UML-Aktivitätsdiagramm modelliert?',
  'Welche Kontrollflussüberdeckung wird durch diese Testfälle erreicht?',
  'Wie unterscheidet sich Abstract Factory von Factory Method?',
  'Wie berechnet man beim Netzplan den freien Puffer?',
] as const;

const statuses = ['open', 'in_progress', 'answered', 'solved'] as const;
const authors = ['Anna', 'Ben', 'Cem', 'Dana'] as const;

export const questions: Question[] = titles.map((title, index) => ({
  id: `q${index + 1}`,
  title,
  body: 'Realistische Examensfrage mit Kontext, Lösungsansatz, Markdown, LaTeX und Anhängen.',
  subject:
    index % 2 ? 'Algorithmen und Datenstrukturen' : 'Theoretische Informatik',
  topic: index % 2 ? 'Graphalgorithmen' : 'Entscheidbarkeit',
  tags: ['examen', index % 2 ? 'graphen' : 'berechenbarkeit'],
  status: statuses[index % statuses.length],
  priority: index === 3 ? 'dringend' : 'normal',
  difficulty: index % 3 === 0 ? 'Examensniveau' : 'mittel',
  examYear: 2024 - index,
  source: `Aufgabe ${index + 1}`,
  answers: index % 5,
  votes: index * 2,
  updatedAt: new Date(Date.now() - index * 86_400_000).toISOString(),
  author: authors[index % authors.length],
  acceptedAnswerId: index % 4 === 3 ? 'a1' : undefined,
}));
