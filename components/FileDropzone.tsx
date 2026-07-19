'use client';

import { useState } from 'react';

import { validateUpload } from '@/lib/validation';

const MAX_ATTACHMENTS = 8;

export function FileDropzone() {
  const [filenames, setFilenames] = useState<string[]>([]);
  const [error, setError] = useState('');

  function handleFiles(files: FileList | null) {
    if (!files) {
      return;
    }

    const nextFilenames: string[] = [];

    for (const file of Array.from(files).slice(0, MAX_ATTACHMENTS)) {
      const validation = validateUpload(file);

      if (!validation.ok) {
        setError(validation.error ?? 'Uploadfehler');
        return;
      }

      nextFilenames.push(file.name);
    }

    setError('');
    setFilenames(nextFilenames);
  }

  return (
    <div className="card">
      <label className="block font-semibold">Anhänge (PNG, JPEG, WebP, PDF)</label>
      <input
        accept="image/png,image/jpeg,image/webp,application/pdf"
        className="mt-3"
        multiple
        onChange={(event) => handleFiles(event.target.files)}
        type="file"
      />

      {error ? <p className="text-red-600">{error}</p> : null}

      <ul>
        {filenames.map((filename) => (
          <li key={filename}>{filename}</li>
        ))}
      </ul>
    </div>
  );
}
