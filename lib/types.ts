export const statuses = [
  'open',
  'in_progress',
  'answered',
  'solved',
  'needs_clarification',
  'archived',
] as const;

export type QuestionStatus = (typeof statuses)[number];

export const statusLabels: Record<QuestionStatus, string> = {
  open: 'Offen',
  in_progress: 'In Bearbeitung',
  answered: 'Beantwortet',
  solved: 'Gelöst',
  needs_clarification: 'Rückfrage notwendig',
  archived: 'Archiviert',
};

export type Priority = 'normal' | 'wichtig' | 'dringend';
export type Difficulty = 'Grundlagen' | 'mittel' | 'anspruchsvoll' | 'Examensniveau';

export type Subject = {
  id: string;
  name: string;
  topics: string[];
};

export type Question = {
  id: string;
  title: string;
  body: string;
  subject: string;
  topic: string;
  tags: string[];
  status: QuestionStatus;
  priority: Priority;
  difficulty: Difficulty;
  examYear: number;
  source: string;
  answers: number;
  votes: number;
  updatedAt: string;
  author: string;
  acceptedAnswerId?: string;
};

export const subjects: Subject[] = [
  {
    id: 'ti',
    name: 'Theoretische Informatik',
    topics: [
      'Berechenbarkeit',
      'Entscheidbarkeit',
      'Halteproblem',
      'Reduktionen',
      'Satz von Rice',
      'Semi-Entscheidbarkeit',
      'Komplexitätstheorie',
      'NP-Vollständigkeit',
      'Formale Sprachen',
      'Automaten',
      'Grammatiken',
      'Turingmaschinen',
    ],
  },
  {
    id: 'algo',
    name: 'Algorithmen und Datenstrukturen',
    topics: [
      'Laufzeitanalyse',
      'Mastertheorem',
      'Graphalgorithmen',
      'BFS',
      'DFS',
      'Dijkstra',
      'A-Stern',
      'Dynamische Programmierung',
      'Rucksackproblem',
      'Sortierverfahren',
      'Suchverfahren',
    ],
  },
  {
    id: 'db',
    name: 'Datenbanken',
    topics: [
      'ER-Modell',
      'Relationales Modell',
      'Funktionale Abhängigkeiten',
      'Normalformen',
      'Relationale Algebra',
      'Tupelkalkül',
      'Bereichskalkül',
      'SQL',
      'Transaktionen',
      'Indexstrukturen',
    ],
  },
  {
    id: 'sw',
    name: 'Softwaresysteme',
    topics: [
      'UML',
      'Klassendiagramme',
      'Sequenzdiagramme',
      'Aktivitätsdiagramme',
      'Entwurfsmuster',
      'Testverfahren',
      'Kontrollflussüberdeckung',
      'Projektmanagement',
      'Netzplantechnik',
      'Nebenläufigkeit',
    ],
  },
  {
    id: 'did',
    name: 'Informatikdidaktik',
    topics: [
      'Unterrichtsplanung',
      'Kompetenzmodelle',
      'Lernaufgaben',
      'Leistungsbewertung',
      'didaktische Reduktion',
      'Unterrichtsmethoden',
    ],
  },
];
