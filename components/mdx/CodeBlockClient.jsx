'use client';

import { useState } from 'react';
import { Check, Copy, FileCode2, Terminal } from 'lucide-react';
import styles from '@/components/CodeBlock.module.css';

export function CodeBlockClient({
  code = '',
  html = '',
  language = 'text',
  label = 'Text',
  filename = '',
  showLineNumbers = false,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const isShell = language === 'bash' || language === 'shell' || language === 'sh';
  const showHeader = Boolean(filename || label);

  return (
    <div className={`${styles.wrapper} ${showLineNumbers ? 'code-line-numbers' : ''}`}>
      {showHeader && (
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            {filename ? (
              <>
                {isShell ? (
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" />
                ) : (
                  <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" />
                )}
                <span className={styles.filename}>{filename}</span>
              </>
            ) : null}
            <span className={styles.langBadge}>{label}</span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? 'Copied to clipboard' : 'Copy code to clipboard'}
            className={`${styles.copyButton} ${copied ? styles.copyButtonSuccess : ''}`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}

      {!showHeader && (
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied to clipboard' : 'Copy code to clipboard'}
          className={`${styles.copyButton} ${styles.floatingCopy} ${
            copied ? styles.copyButtonSuccess : ''
          }`}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      )}

      <div
        className={`${styles.body} subtle-scroll`}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {/* Screen reader live region for copy confirmation */}
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? 'Code copied to clipboard.' : ''}
      </span>
    </div>
  );
}
