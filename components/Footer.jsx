import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-subtle)]">
      <div className="mx-auto max-w-[1480px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[var(--fg)]">
              <Logo className="h-6 w-6" />
              <span className="text-sm font-semibold tracking-tight">{siteConfig.name}</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[var(--fg-muted)]">
              Sample developer documentation built with Next.js App Router, JavaScript ES6+, Tailwind CSS, MDX, Shiki, Mermaid, and Motion. All API URLs and product metrics are illustrative examples.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 text-sm">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
                Documentation
              </h3>
              <ul className="mt-3 space-y-2 text-[var(--fg-muted)]">
                <li>
                  <Link href="/docs/getting-started/introduction" className="hover:text-[var(--fg)] transition-colors">
                    Getting Started
                  </Link>
                </li>
                <li>
                  <Link href="/docs/guides/basic-usage" className="hover:text-[var(--fg)] transition-colors">
                    Guides
                  </Link>
                </li>
                <li>
                  <Link href="/docs/components/buttons" className="hover:text-[var(--fg)] transition-colors">
                    Components
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
                Reference
              </h3>
              <ul className="mt-3 space-y-2 text-[var(--fg-muted)]">
                <li>
                  <Link href="/docs/api-reference/api-overview" className="hover:text-[var(--fg)] transition-colors">
                    API Overview
                  </Link>
                </li>
                <li>
                  <Link href="/docs/resources/examples" className="hover:text-[var(--fg)] transition-colors">
                    Examples
                  </Link>
                </li>
                <li>
                  <Link href="/docs/resources/changelog" className="hover:text-[var(--fg)] transition-colors">
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
                Project
              </h3>
              <ul className="mt-3 space-y-2 text-[var(--fg-muted)]">
                <li>
                  <Link href="/docs/resources/contributing" className="hover:text-[var(--fg)] transition-colors">
                    Contributing
                  </Link>
                </li>
                <li>
                  <Link href="/docs/resources/license" className="hover:text-[var(--fg)] transition-colors">
                    License
                  </Link>
                </li>
                <li>
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--fg)] transition-colors"
                  >
                    GitHub (Example)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {siteConfig.name} — Sample documentation starter (MIT License).</span>
          <span>No real API endpoints or production credentials are included.</span>
        </div>
      </div>
    </footer>
  );
}
