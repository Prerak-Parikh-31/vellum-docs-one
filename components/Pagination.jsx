import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function Pagination({ prev, next }) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Documentation pagination"
      className="mt-14 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col items-start rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 transition-all hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)]">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <span className="mt-1.5 text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
            {prev.title}
          </span>
          <span className="mt-0.5 text-xs text-[var(--fg-muted)]">{prev.sectionTitle}</span>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col items-end rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-right transition-all hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)]">
            Next
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="mt-1.5 text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
            {next.title}
          </span>
          <span className="mt-0.5 text-xs text-[var(--fg-muted)]">{next.sectionTitle}</span>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}
    </nav>
  );
}
