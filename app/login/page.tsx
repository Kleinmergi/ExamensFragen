'use client';

import { useState } from 'react';

import { createClient } from '@/lib/supabase';

type OAuthProvider = 'google' | 'azure';

export default function Login() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendMagicLink() {
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
      },
    });

    setMessage(
      error
        ? error.message
        : 'Anmeldelink wurde versendet. Bitte Postfach prüfen.',
    );
    setLoading(false);
  }

  async function signInWithOAuth(provider: OAuthProvider) {
    setLoading(true);

    await createClient().auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });
  }

  return (
    <div className="mx-auto max-w-lg space-y-4 card">
      <h1 className="text-2xl font-bold">Anmelden</h1>
      <p>
        Anmeldung ist notwendig, um Beiträge zu erstellen. Keine selbst
        verwalteten Passwörter.
      </p>

      <button className="btn w-full" onClick={() => signInWithOAuth('google')}>
        Mit Google anmelden
      </button>
      <button className="btn w-full" onClick={() => signInWithOAuth('azure')}>
        Mit Microsoft anmelden
      </button>

      <input
        className="input"
        onChange={(event) => setEmail(event.target.value)}
        placeholder="name@example.de"
        type="email"
        value={email}
      />
      <button
        className="btn w-full"
        disabled={loading || !email}
        onClick={sendMagicLink}
      >
        Anmeldelink senden
      </button>

      {message ? <p role="status">{message}</p> : null}

      <p className="text-xs text-slate-500">
        Datenschutzhinweis: Supabase Auth verarbeitet die E-Mail zur Anmeldung.
      </p>
    </div>
  );
}
