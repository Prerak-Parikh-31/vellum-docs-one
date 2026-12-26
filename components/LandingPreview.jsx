'use client';

import { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function LandingPreview() {
  const [tone, setTone] = useState('indigo');
  const [copied, setCopied] = useState(false);

  const toneClasses = {
    indigo: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    emerald: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    slate: 'bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200',
  };

  const snippet = `<Button variant="${tone}">\n  Deploy Docs\n</Button>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
          Live Sample
        </span>
        <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-1">
          {['indigo', 'emerald', 'slate'].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTone(key)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium capitalize transition-colors cursor-pointer ${
                tone === key
                  ? 'bg-[var(--bg)] text-[var(--fg)] shadow-sm'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] py-10">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          className={`inline-flex h-10 items-center gap-2 rounded-lg px-5 text-sm font-semibold shadow-sm transition-colors cursor-pointer ${toneClasses[tone]}`}
        >
          <Sparkles className="h-4 w-4" />
          Deploy Docs
        </motion.button>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-code)] px-4 py-3">
        <code className="font-mono text-xs text-[var(--fg-secondary)]">
          {`<Button variant="${tone}">Deploy Docs</Button>`}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy snippet"
          className="ml-3 inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-[11px] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
