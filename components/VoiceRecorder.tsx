'use client';

import { useRef, useState } from 'react';

const preferredMimeTypes = [
  'audio/webm;codecs=opus',
  'audio/mp4',
  'audio/webm',
] as const;

function getSupportedMimeType() {
  return (
    preferredMimeTypes.find((mimeType) => MediaRecorder.isTypeSupported(mimeType)) ??
    ''
  );
}

export function VoiceRecorder() {
  const [recorder, setRecorder] = useState<MediaRecorder | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [started, setStarted] = useState(false);
  const chunks = useRef<Blob[]>([]);

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeType = getSupportedMimeType();
    const nextRecorder = new MediaRecorder(
      stream,
      mimeType ? { mimeType } : undefined,
    );

    chunks.current = [];
    nextRecorder.ondataavailable = (event) => chunks.current.push(event.data);
    nextRecorder.onstop = () => {
      setPreviewUrl(
        URL.createObjectURL(new Blob(chunks.current, { type: nextRecorder.mimeType })),
      );
      stream.getTracks().forEach((track) => track.stop());
    };

    nextRecorder.start();
    setRecorder(nextRecorder);
    setStarted(true);
  }

  function stopRecording() {
    recorder?.stop();
    setStarted(false);
  }

  return (
    <div className="card">
      <h3 className="font-semibold">Sprachnachricht</h3>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Das Mikrofon startet nur nach Zustimmung. Aufnahmen werden erst nach dem
        Absenden hochgeladen.
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn" disabled={started} onClick={startRecording}>
          Start
        </button>
        <button
          className="btn"
          disabled={!recorder || recorder.state !== 'recording'}
          onClick={() => recorder?.pause()}
        >
          Pause
        </button>
        <button
          className="btn"
          disabled={!recorder || recorder.state !== 'paused'}
          onClick={() => recorder?.resume()}
        >
          Fortsetzen
        </button>
        <button
          className="btn"
          disabled={!recorder || recorder.state === 'inactive'}
          onClick={stopRecording}
        >
          Stop
        </button>
      </div>

      {previewUrl ? <audio className="mt-3 w-full" controls src={previewUrl} /> : null}
    </div>
  );
}
