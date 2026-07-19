# ExamensFragen

ExamensFragen ist eine moderne kollaborative Plattform für die Vorbereitung auf das Informatik-Staatsexamen. Die App kombiniert Frage-und-Antwort-System, Ticketverlauf, Chat-Anmutung, Kanban-Board, private Uploads und Sprachnachrichten auf Basis von Next.js und Supabase.

## Status

Das Repository enthält ein funktionsorientiertes MVP-Gerüst mit:

- Next.js App Router, React, TypeScript und Tailwind CSS
- Supabase Auth mit Magic Link sowie vorbereiteten Google- und Microsoft/Azure-OAuth-Flows
- serverseitigem Auth-Callback unter `/auth/callback`
- Onboarding-, Dashboard-, Kanban-, Frage-erstellen-, Detail-, Profil-, Notification-, Legal- und Offline-Seiten
- Markdown-/LaTeX-Editor mit sanitizter Vorschau
- clientseitiger Uploadprüfung für Bilder, PDFs und Audio
- Browser-Sprachnachrichten mit MIME-Type-Erkennung
- Supabase-Schema, RLS-Policies, Storage-Buckets, Workflow-Funktion für akzeptierte Antworten und Seed-Daten
- Unit-Tests für Validierung, Uploadprüfung, Mention-Parsing und Statusberechtigungen

## Schnellstart lokal

```bash
cp .env.example .env.local
npm install
npm run dev
```

Öffne anschließend `http://localhost:3000`.

Falls `npm install` mit `403 Forbidden` fehlschlägt, liegt das an Registry-/Proxy-Policies der Umgebung. Prüfe dann:

```bash
npm config get registry
npm config delete proxy
npm config delete https-proxy
npm install
```

## Umgebungsvariablen

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=server-only-never-expose
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Wichtig: `SUPABASE_SERVICE_ROLE_KEY` darf niemals an Client Components oder `NEXT_PUBLIC_*` gelangen.

## Supabase einrichten

1. Neues Supabase-Projekt erstellen.
2. `.env.local` mit Project URL und anon key befüllen.
3. Migrationen in Reihenfolge ausführen:

```bash
supabase link --project-ref <project-ref>
supabase db push
```

Alternativ kannst du die Dateien aus `supabase/migrations` nacheinander in der Supabase SQL-Konsole ausführen.

## Storage-Buckets

Die Migration `002_storage_and_workflows.sql` legt private Buckets an:

- `question-images`
- `question-documents`
- `voice-messages`
- `profile-images`

Die Buckets sind nicht öffentlich. Für Downloads sollten später zeitlich begrenzte Signed URLs über serverseitige Route Handler erzeugt werden.

## Auth konfigurieren

### Magic Link

1. Supabase Dashboard → Authentication → Providers → Email aktivieren.
2. Redirect URL hinzufügen: `http://localhost:3000/auth/callback`.
3. Produktiv zusätzlich hinzufügen: `https://fragen.example.de/auth/callback`.

### Google OAuth

1. Google Cloud OAuth Client erstellen.
2. In Google als Authorized redirect URI setzen: `https://<project-ref>.supabase.co/auth/v1/callback`.
3. Client ID und Secret in Supabase → Auth → Providers → Google eintragen.

### Microsoft/Azure OAuth

1. Azure App Registration erstellen.
2. Redirect URI setzen: `https://<project-ref>.supabase.co/auth/v1/callback`.
3. Client ID und Secret in Supabase → Auth → Providers → Azure eintragen.

## Qualitätssicherung

```bash
npm run typecheck
npm test
npm run build
```

## Deployment auf Vercel

1. Repository mit Vercel verbinden.
2. Environment Variables aus `.env.local` in Vercel setzen.
3. Eigene Domain, z. B. `fragen.example.de`, aktivieren.
4. Supabase Site URL auf `https://fragen.example.de` setzen.
5. Supabase Redirect URLs ergänzen:
   - `https://fragen.example.de/auth/callback`
   - `https://fragen.example.de/onboarding`
6. Deployment ausführen.

## Betrieb auf anderem Node.js-Hoster

Erforderlich sind:

- Node.js Runtime
- Next.js Server oder Standalone Build
- HTTPS
- sichere Umgebungsvariablen
- Weiterleitung aller App-Routen an Next.js

Ein rein statischer Webspace ohne Node.js ist nicht ausreichend, weil Auth-Callbacks, Server Actions, spätere Signed URLs und sichere serverseitige Operationen benötigt werden.

## Datenschutz- und Sicherheitscheckliste

- RLS für alle Tabellen aktivieren und testen.
- Storage-Buckets privat halten.
- Dateityp und Dateigröße client- und serverseitig prüfen.
- Markdown nur mit Sanitizer rendern.
- Service-Role-Key nie im Browser verwenden.
- Rollen ausschließlich über `user_roles` und abgesicherte Admin-Funktionen vergeben.
- Hochschul-Verifikation nicht durch normale Profilupdates erlauben.
- Impressum, Datenschutz und Nutzungsbedingungen vor Produktion rechtlich ersetzen.

## Bekannte Einschränkungen

- Die UI nutzt aktuell noch Demo-Daten an einigen Stellen; der Frage-erstellen-Serverpfad ist vorbereitet.
- Signed-URL-Auslieferung für private Uploads ist als nächster Backend-Schritt vorgesehen.
- Realtime, Notifications und Moderation haben Datenmodell und UI-Platzhalter, brauchen aber noch produktive Verdrahtung.
- In dieser Ausführungsumgebung war `npm install` durch Registry-Policy blockiert; lokal mit funktionierender Registry sollten Installation und Checks ausgeführt werden.

Weitere Details stehen in `docs/SETUP.md`, `ARCHITECTURE.md`, `BACKLOG.md` und `docs/ROADMAP.md`.
