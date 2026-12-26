export function PropsTable({ data = [] }) {
  if (!Array.isArray(data) || data.length === 0) return null;

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[var(--border)]">
      <div className="subtle-scroll overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead className="bg-[var(--bg-subtle)] text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            <tr>
              <th className="border-b border-[var(--border)] px-4 py-3">Prop</th>
              <th className="border-b border-[var(--border)] px-4 py-3">Type</th>
              <th className="border-b border-[var(--border)] px-4 py-3">Default</th>
              <th className="border-b border-[var(--border)] px-4 py-3">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
            {data.map((prop) => (
              <tr key={prop.name} className="transition-colors hover:bg-[var(--bg-subtle)]/50">
                <td className="px-4 py-3 align-top font-mono text-[13px] font-semibold text-[var(--fg)] whitespace-nowrap">
                  {prop.name}
                  {prop.required && (
                    <span className="ml-1 text-rose-500" title="Required">
                      *
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 align-top">
                  <code className="rounded bg-[var(--bg-subtle)] border border-[var(--border)] px-1.5 py-0.5 font-mono text-xs text-[var(--accent)]">
                    {prop.type}
                  </code>
                </td>
                <td className="px-4 py-3 align-top font-mono text-xs text-[var(--fg-muted)] whitespace-nowrap">
                  {prop.default ?? '—'}
                </td>
                <td className="px-4 py-3 align-top text-[13.5px] leading-relaxed text-[var(--fg-secondary)]">
                  {prop.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
