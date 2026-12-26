import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--accent)]">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          404 · Not Found
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
          Documentation page not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
          The page you requested may have been moved or renamed. Use Ctrl+K to search across all documentation pages.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/docs/getting-started/introduction"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Introduction
          </Link>
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-xl border border-[var(--border)] px-5 text-sm font-semibold text-[var(--fg)] hover:bg-[var(--bg-subtle)]"
          >
            Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
