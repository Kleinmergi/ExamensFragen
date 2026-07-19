const notifications = [
  'Neue Antwort auf deine Frage',
  'Statusänderung einer abonnierten Frage',
  'Deine Antwort wurde akzeptiert',
] as const;

export default function Notifications() {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Benachrichtigungen</h1>

      {notifications.map((notification) => (
        <div className="card" key={notification}>
          {notification}
          <button className="float-right rounded-xl border px-3 py-1">
            gelesen
          </button>
        </div>
      ))}
    </div>
  );
}
