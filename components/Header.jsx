'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { Logo } from './Logo';
import { ThemeSwitcher } from './ThemeSwitcher';
import { SearchModal } from './SearchModal';

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function Header({ showMobileNavTrigger = false, mobileNavOpen = false, onToggleMobileNav }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 h-[var(--header-height)] w-full border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1480px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Mobile toggle + Logo */}
          <div className="flex items-center gap-2.5 min-w-0">
            {showMobileNavTrigger && (
              <button
                type="button"
                onClick={onToggleMobileNav}
                aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileNavOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] lg:hidden cursor-pointer"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            )}

            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg pr-1 text-[var(--fg)] transition-opacity hover:opacity-85"
            >
              <Logo className="h-7 w-7 shrink-0" />
              <span className="truncate text-[15px] font-bold tracking-tight">
                {siteConfig.name}
              </span>
              <span className="hidden rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--fg-muted)] sm:inline-block">
                Sample
              </span>
            </Link>

            {/* Primary desktop nav */}
            <nav aria-label="Primary navigation" className="ml-3 hidden items-center gap-0.5 lg:flex">
              {siteConfig.navLinks.slice(1).map((link) => {
                const sectionPrefix = link.href.split('/').slice(0, 3).join('/');
                const active = pathname.startsWith(sectionPrefix);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Search + Theme + GitHub */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search documentation (Ctrl+K or Command+K)"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 text-sm text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:w-48 xl:w-64 sm:justify-between cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline text-xs">Search docs...</span>
              </span>
              <kbd className="hidden rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--fg-muted)] sm:inline-block">
                Ctrl K
              </kbd>
            </button>

            <ThemeSwitcher />

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository (example link)"
              title="GitHub repository (example link)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
