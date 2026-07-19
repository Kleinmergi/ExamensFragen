# Architektur

ExamensFragen ist ein Next.js-App-Router-MVP mit Supabase als einzigem Backend. Sicherheitsrelevante Regeln liegen in PostgreSQL/RLS und Storage-Policies, nicht nur in der UI.

## Verlaufsmodell
Antworten bleiben als eigene Tabelle erhalten, weil akzeptierte Lösungen, Stimmen und fachliche Bewertung klar daran hängen. `discussion_entries`, `attachments`, `audio_messages`, `question_status_history` und `moderation_actions` bilden gemeinsam den chronologischen Ticket-/Chat-Verlauf. Diese Entscheidung vermeidet polymorphe Fremdschlüssel für die wichtigste Domäne (Antworten), erlaubt aber Realtime-Abos pro Frage.

## Rollen
Rollen liegen ausschließlich in `user_roles`. Normale Nutzer ändern weder Rollen noch Hochschul-Verifikation. Admin-Operationen laufen über Security-Definer-Funktionen und Service-Role nur serverseitig.

## Uploads
Storage-Buckets sind privat: `question-images`, `question-documents`, `voice-messages`, `profile-images`. Pfade sind UUID-basiert; Originalnamen werden nur als Metadaten gespeichert.

## Spätere Erweiterungen
Transkription, Embeddings, SAML/OIDC-Hochschul-SSO, Lernkarten und Push-Nachrichten sind durch Tabellenfelder und Settings vorbereitet, aber nicht als Fake-Implementierung eingebaut.
