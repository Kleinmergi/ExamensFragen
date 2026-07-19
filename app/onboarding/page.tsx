export default function Onboarding() {
  return (
    <form className="mx-auto max-w-2xl space-y-4 card">
      <h1 className="text-2xl font-bold">Onboarding</h1>

      <input className="input" placeholder="Anzeigename" />
      <input
        className="input"
        placeholder="Universität/Hochschule (nicht verifiziert)"
      />
      <input className="input" placeholder="Studiengang" />
      <input className="input" placeholder="Abschluss/Prüfungsart" />
      <input className="input" type="date" />
      <textarea className="input" placeholder="Kurze Beschreibung (optional)" />

      <p className="rounded-xl bg-amber-50 p-3 text-amber-900">
        Die angegebene Hochschule ist nicht verifiziert. Verifikationsfelder sind
        serverseitig geschützt.
      </p>

      <button className="btn">Profil speichern</button>
    </form>
  );
}
