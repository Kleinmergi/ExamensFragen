# Schritt-für-Schritt-Anleitung

Diese Anleitung bringt ExamensFragen lokal und anschließend auf einer eigenen Domain online.

## 1. Voraussetzungen

- Node.js 20 oder neuer
- npm 10 oder neuer
- Supabase-Projekt
- Für Produktion: Vercel-Projekt oder ein anderer Node.js-fähiger Hoster

## 2. Repository vorbereiten

```bash
cp .env.example .env.local
npm install
```

Wenn `npm install` durch eine Registry-Policy scheitert, prüfe Proxy/Registry:

```bash
npm config get registry
npm config delete proxy
npm config delete https-proxy
npm install
```

## 3. Supabase-Projekt anlegen

1. Neues Projekt in Supabase erstellen.
2. Project URL und anon key kopieren.
3. Werte in `.env.local` eintragen:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<nur-serverseitig-verwenden>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 4. Migrationen ausführen

Mit Supabase CLI:

```bash
supabase link --project-ref <project-ref>
supabase db push
```

Alternativ die SQL-Dateien aus `supabase/migrations` in der Supabase SQL-Konsole in Reihenfolge ausführen.

## 5. Seed-Daten laden

```bash
supabase db reset
```

Oder `supabase/seed/seed.sql` in der SQL-Konsole ausführen.

## 6. Auth konfigurieren

### Magic Link

- Supabase Dashboard → Authentication → Providers → Email aktivieren.
- Confirm email aktivieren.
- Redirect URL lokal zulassen: `http://localhost:3000/auth/callback`.

### Google OAuth

- Google Cloud OAuth Client erstellen.
- Authorized redirect URI in Google setzen: `https://<project-ref>.supabase.co/auth/v1/callback`.
- Client ID/Secret in Supabase eintragen.

### Microsoft/Azure OAuth

- Azure App Registration erstellen.
- Redirect URI setzen: `https://<project-ref>.supabase.co/auth/v1/callback`.
- Client ID/Secret in Supabase eintragen.

## 7. Lokale App starten

```bash
npm run dev
```

App öffnen: `http://localhost:3000`.

## 8. Qualitätssicherung

```bash
npm run typecheck
npm test
npm run build
```

## 9. Deployment auf Vercel

1. Repository mit Vercel verbinden.
2. Environment Variables aus `.env.local` in Vercel eintragen.
3. Supabase Site URL auf `https://fragen.example.de` setzen.
4. Redirect URLs ergänzen:
   - `https://fragen.example.de/auth/callback`
   - `https://fragen.example.de/onboarding`
5. Deployment ausführen.

## 10. Vor Produktivbetrieb prüfen

- Impressum, Datenschutz, Nutzungsbedingungen rechtlich ersetzen.
- RLS-Policies mit Testnutzern prüfen.
- Storage-Policies in Supabase Dashboard verifizieren.
- Service-Role-Key niemals an den Browser ausliefern.
- CSP in `next.config.mjs` an eigene Domains anpassen.
