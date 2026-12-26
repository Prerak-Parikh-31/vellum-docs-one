'use client';

import { useEffect, useId, useState } from 'react';
import { useTheme } from 'next-themes';

export function MermaidDiagram({ chart = '', caption = '' }) {
  const reactId = useId();
  const safeId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const trimmed = String(chart || '').trim();
    if (!trimmed) return;

    async function render() {
      try {
        const mermaidModule = await import('mermaid');
        const mermaid = mermaidModule.default;
        const isDark = resolvedTheme === 'dark';

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: isDark ? 'dark' : 'neutral',
          fontFamily: 'var(--font-sans)',
          flowchart: {
            useMaxWidth: false,
            htmlLabels: true,
            padding: 14,
          },
          sequence: {
            useMaxWidth: false,
          },
          themeVariables: isDark
            ? {
                primaryColor: '#312e81',
                primaryTextColor: '#f4f4f5',
                primaryBorderColor: '#818cf8',
                lineColor: '#71717a',
                secondaryColor: '#18181b',
                tertiaryColor: '#111114',
              }
            : {
                primaryColor: '#eef2ff',
                primaryTextColor: '#0f172a',
                primaryBorderColor: '#4f46e5',
                lineColor: '#64748b',
                secondaryColor: '#f8fafc',
                tertiaryColor: '#ffffff',
              },
        });

        const renderId = `${safeId}-${Math.random().toString(36).slice(2, 8)}`;
        const result = await mermaid.render(renderId, trimmed);
        if (active) {
          setSvg(result.svg);
          setError('');
        }
      } catch (err) {
        if (active) {
          setError(err?.message || 'Unable to render diagram.');
          setSvg('');
        }
      }
    }

    render();
    return () => {
      active = false;
    };
  }, [chart, resolvedTheme, safeId]);

  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs text-[var(--fg-muted)]">
        <span className="font-mono font-semibold uppercase tracking-wider">Diagram</span>
        {caption && <span className="truncate">{caption}</span>}
      </div>
      <div className="subtle-scroll overflow-x-auto p-5 sm:p-6 min-h-[140px]">
        {error ? (
          <div className="w-full rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200">
            Diagram could not be rendered: {error}
          </div>
        ) : svg ? (
          <div
            className="mermaid-svg flex justify-center min-w-fit [&_svg]:max-w-none [&_svg]:h-auto [&_svg]:mx-auto"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="py-10 text-center text-xs text-[var(--fg-muted)]">Rendering diagram…</div>
        )}
      </div>
    </figure>
  );
}
