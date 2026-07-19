'use client';

import 'katex/dist/katex.min.css';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import rehypeSanitize from 'rehype-sanitize';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

type MarkdownEditorProps = {
  label?: string;
  name?: string;
};

export function MarkdownEditor({ label = 'Text', name }: MarkdownEditorProps) {
  const [value, setValue] = useState('');

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <label className="block">
        <span className="font-medium">{label}</span>
        <textarea
          className="input mt-2 min-h-56"
          name={name}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Markdown, Code, Tabellen und LaTeX wie $O(n \\log n)$"
          value={value}
        />
      </label>

      <div className="prose max-w-none card dark:prose-invert">
        <h3>Vorschau</h3>
        <ReactMarkdown
          rehypePlugins={[rehypeSanitize, rehypeKatex]}
          remarkPlugins={[remarkGfm, remarkMath]}
        >
          {value || 'Noch keine Eingabe.'}
        </ReactMarkdown>

        <details>
          <summary>LaTeX-Hilfe</summary>
          <p>
            <code>$O(n \\log n)$</code>, <code>$\\Theta(n^2)$</code>, Mengen{' '}
            <code>$A \\subseteq B$</code>.
          </p>
        </details>
      </div>
    </div>
  );
}
