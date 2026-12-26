import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function DocCard({ title, description, href }) {
  const inner = (
    <div className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 transition-all hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)] hover:shadow-[var(--shadow-sm)]">
      <div>
        <h4 className="!m-0 text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
          {title}
        </h4>
        {description && (
          <p className="!mb-0 !mt-1.5 text-[13px] leading-relaxed text-[var(--fg-muted)]">
            {description}
          </p>
        )}
      </div>
      {href && (
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
          Read more
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="!no-underline">
        {inner}
      </Link>
    );
  }
  return inner;
}

export function CardGrid({ cols = 2, children }) {
  const colClass = cols === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
  return <div className={`my-6 grid grid-cols-1 gap-4 ${colClass}`}>{children}</div>;
}
