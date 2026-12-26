'use client';

import { useState } from 'react';
import { Eye, Code2, Check, Copy } from 'lucide-react';
import { DEMO_REGISTRY } from '@/components/demos/DemoRegistry';

export function ComponentPreview({ name, title, code = '', language = 'jsx' }) {
  const [tab, setTab] = useState('preview');
  const [copied, setCopied] = useState(false);

  const DemoComponent = DEMO_REGISTRY[name];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-sm)]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2">
        <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5">
          <button
            type="button"
            onClick={() => setTab('preview')}
            aria-pressed={tab === 'preview'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              tab === 'preview'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => setTab('code')}
            aria-pressed={tab === 'code'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              tab === 'code'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            Code
          </button>
        </div>

        <div className="flex items-center gap-2">
          {title && <span className="hidden text-xs font-medium text-[var(--fg-muted)] sm:inline">{title}</span>}
          {code && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy example code"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      {tab === 'preview' ? (
        <div className="p-5 sm:p-6 bg-[var(--bg)]">
          {DemoComponent ? (
            <DemoComponent />
          ) : (
            <p className="text-sm text-[var(--fg-muted)]">
              Preview unavailable for &ldquo;{name}&rdquo;.
            </p>
          )}
        </div>
      ) : (
        <div className="subtle-scroll overflow-x-auto bg-[var(--bg-code)] p-4">
          <div className="mb-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[var(--fg-muted)]">
            <span>{language}</span>
            <span>Interactive example</span>
          </div>
          <pre className="!m-0 font-mono text-[13px] leading-relaxed text-[var(--fg-secondary)]">
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
