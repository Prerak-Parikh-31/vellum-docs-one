'use client';

import { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, FileText, Hash, CornerDownLeft, X, Sparkles, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '@/lib/site-config';

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightText({ text, query }) {
  if (!text) return null;
  const terms = query
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  if (terms.length === 0) return text;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  const parts = String(text).split(pattern);

  return parts.map((part, idx) =>
    terms.some((t) => t.toLowerCase() === part.toLowerCase()) ? (
      <mark key={idx} className="search-highlight">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function buildSnippet(content, terms) {
  if (!content) return '';
  const lower = content.toLowerCase();
  let firstIdx = -1;
  for (const term of terms) {
    const idx = lower.indexOf(term);
    if (idx !== -1 && (firstIdx === -1 || idx < firstIdx)) {
      firstIdx = idx;
    }
  }
  if (firstIdx === -1) return content.slice(0, 120) + (content.length > 120 ? '…' : '');
  const start = Math.max(0, firstIdx - 42);
  const end = Math.min(content.length, firstIdx + 98);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < content.length ? '…' : '';
  return prefix + content.slice(start, end).trim() + suffix;
}

function searchIndexItems(items, rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];
  const terms = query.split(/\s+/).filter(Boolean);
  const results = [];

  for (const item of items) {
    const titleLower = (item.title || '').toLowerCase();
    const descLower = (item.description || '').toLowerCase();
    const sectionLower = (item.section || '').toLowerCase();
    const contentLower = (item.content || '').toLowerCase();
    const keywordsLower = (item.keywords || []).join(' ').toLowerCase();

    let score = 0;
    let matchedHeading = null;

    for (const term of terms) {
      let termMatched = false;
      if (titleLower === term) {
        score += 120;
        termMatched = true;
      } else if (titleLower.includes(term)) {
        score += 65;
        termMatched = true;
      }

      if (keywordsLower.includes(term)) {
        score += 38;
        termMatched = true;
      }

      if (sectionLower.includes(term)) {
        score += 20;
        termMatched = true;
      }

      if (descLower.includes(term)) {
        score += 26;
        termMatched = true;
      }

      if (Array.isArray(item.headings)) {
        for (const h of item.headings) {
          if (h.text.toLowerCase().includes(term)) {
            score += 30;
            termMatched = true;
            if (!matchedHeading) matchedHeading = h;
          }
        }
      }

      if (contentLower.includes(term)) {
        score += 12;
        termMatched = true;
      }

      if (!termMatched) {
        score = 0;
        break;
      }
    }

    if (score > 0) {
      results.push({
        id: item.id,
        title: item.title,
        section: item.section,
        href: matchedHeading ? `${item.href}#${matchedHeading.id}` : item.href,
        matchedHeading,
        snippet: buildSnippet(item.description || item.content, terms),
        bodySnippet: buildSnippet(item.content, terms),
        score,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, 14);
}

export function SearchModal({ open, onClose }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(null);
  const [fetchFailed, setFetchFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const loading = open && index === null && !fetchFailed;

  const handleClose = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  // Lazy load search index when modal opens
  useEffect(() => {
    if (!open || index !== null || fetchFailed) return;
    let cancelled = false;
    fetch('/search-index.json')
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data) => {
        if (!cancelled) {
          setIndex(Array.isArray(data.items) ? data.items : []);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIndex([]);
          setFetchFailed(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [open, index, fetchFailed]);

  // Focus input when opened & lock background scroll
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [open]);

  const results = useMemo(() => {
    if (!index || !query.trim()) return [];
    return searchIndexItems(index, query);
  }, [index, query]);

  const suggestions = siteConfig.searchSuggestions;
  const displayCount = query.trim() ? results.length : suggestions.length;

  const navigateTo = useCallback(
    (href) => {
      document.body.style.overflow = '';
      handleClose();
      router.push(href, { scroll: !href.includes('#') });
      if (!href.includes('#')) {
        window.setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }, 60);
      }
    },
    [handleClose, router]
  );

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      handleClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (displayCount === 0) return;
      setActiveIndex((prev) => (prev + 1) % displayCount);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (displayCount === 0) return;
      setActiveIndex((prev) => (prev - 1 + displayCount) % displayCount);
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      if (query.trim()) {
        const chosen = results[activeIndex];
        if (chosen) navigateTo(chosen.href);
      } else {
        const chosen = suggestions[activeIndex];
        if (chosen) navigateTo(chosen.href);
      }
    }
  };

  useEffect(() => {
    const activeEl = listRef.current?.querySelector(`[data-result-index="${activeIndex}"]`);
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh] sm:pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Search documentation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-lg)]"
          >
            {/* Search input header */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search documentation, components, guides, API..."
                aria-label="Search documentation query"
                aria-autocomplete="list"
                aria-controls="docs-search-results"
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveIndex(0);
                  }}
                  aria-label="Clear search query"
                  className="rounded-md p-1 text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Results body */}
            <div
              id="docs-search-results"
              ref={listRef}
              role="listbox"
              className="subtle-scroll max-h-[58vh] overflow-y-auto p-2"
            >
              {loading && (
                <div className="px-4 py-10 text-center text-sm text-[var(--fg-muted)]">
                  Loading documentation index…
                </div>
              )}

              {!loading && !query.trim() && (
                <div className="p-2">
                  <div className="mb-2 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                    Suggested topics
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {suggestions.map((suggestion, idx) => {
                      const active = activeIndex === idx;
                      return (
                        <button
                          key={suggestion.href}
                          type="button"
                          role="option"
                          aria-selected={active}
                          data-result-index={idx}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(suggestion.href)}
                          className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                              : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          <span className="font-medium">{suggestion.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-70" />
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-4 px-2 text-xs text-[var(--fg-muted)]">
                    Indexed {index ? index.length : 0} documentation pages including headings and body text.
                  </p>
                </div>
              )}

              {!loading && query.trim() && results.length === 0 && (
                <div className="px-6 py-12 text-center">
                  <p className="text-sm font-medium text-[var(--fg)]">
                    No results found for “{query}”
                  </p>
                  <p className="mt-1.5 text-xs text-[var(--fg-muted)]">
                    Try searching for a component name, guide topic, or keyword like “modal”, “theme”, or “endpoints”.
                  </p>
                </div>
              )}

              {!loading && query.trim() && results.length > 0 && (
                <ul className="space-y-1">
                  {results.map((result, idx) => {
                    const active = activeIndex === idx;
                    return (
                      <li key={result.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          data-result-index={idx}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(result.href)}
                          className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--accent-soft)]'
                              : 'hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                              active
                                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                                : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)]'
                            }`}
                          >
                            {result.matchedHeading ? (
                              <Hash className="h-3.5 w-3.5" />
                            ) : (
                              <FileText className="h-3.5 w-3.5" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`text-sm font-semibold ${
                                  active ? 'text-[var(--accent)]' : 'text-[var(--fg)]'
                                }`}
                              >
                                <HighlightText text={result.title} query={query} />
                              </span>
                              <span className="rounded-md bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--fg-muted)] border border-[var(--border)]">
                                {result.section}
                              </span>
                            </div>
                            {result.matchedHeading && (
                              <p className="mt-0.5 text-xs font-medium text-[var(--fg-secondary)]">
                                # <HighlightText text={result.matchedHeading.text} query={query} />
                              </p>
                            )}
                            <p className="mt-0.5 line-clamp-2 text-xs text-[var(--fg-muted)]">
                              <HighlightText
                                text={result.bodySnippet || result.snippet}
                                query={query}
                              />
                            </p>
                          </div>
                          {active && (
                            <CornerDownLeft className="mt-1.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer keyboard hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2 text-[11px] text-[var(--fg-muted)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono">↑</kbd>
                  <kbd className="rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono">↓</kbd>
                  Navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono">↵</kbd>
                  Select
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono">Esc</kbd>
                  Close
                </span>
              </div>
              {query.trim() && (
                <span>
                  {results.length} {results.length === 1 ? 'result' : 'results'}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
