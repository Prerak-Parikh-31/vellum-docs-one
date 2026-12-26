'use client';

import { useEffect, useState } from 'react';
import { ListTree, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export function TableOfContents({ headings = [], variant = 'desktop' }) {
  const [activeId, setActiveId] = useState(headings[0]?.id || '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!headings || headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-84px 0px -65% 0px',
        threshold: [0, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Also handle bottom-of-page fallback
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        setActiveId(headings[headings.length - 1].id);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [headings]);

  if (!headings || headings.length === 0) return null;

  const handleClick = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
    setActiveId(id);
    setMobileOpen(false);
  };

  if (variant === 'mobile') {
    return (
      <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] xl:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-4 py-2.5 text-sm font-medium text-[var(--fg)] cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <ListTree className="h-4 w-4 text-[var(--accent)]" />
            On this page
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[var(--fg-muted)] transition-transform ${
              mobileOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.16, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-[var(--border)]"
            >
              <ul className="space-y-1 p-3 text-sm">
                {headings.map((heading) => {
                  const active = activeId === heading.id;
                  return (
                    <li key={heading.id} className={heading.level === 3 ? 'pl-4' : ''}>
                      <a
                        href={`#${heading.id}`}
                        onClick={(e) => handleClick(e, heading.id)}
                        className={`block rounded-md px-2 py-1 transition-colors ${
                          active
                            ? 'font-semibold text-[var(--accent)]'
                            : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                        }`}
                      >
                        {heading.text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <nav aria-label="Table of contents" className="text-sm">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
        <ListTree className="h-3.5 w-3.5 text-[var(--accent)]" />
        On this page
      </div>
      <ul className="space-y-1 border-l border-[var(--border)]">
        {headings.map((heading) => {
          const active = activeId === heading.id;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={(e) => handleClick(e, heading.id)}
                className={`relative block py-1 text-[13px] leading-snug transition-colors ${
                  heading.level === 3 ? 'pl-6' : 'pl-3.5'
                } ${
                  active
                    ? 'font-medium text-[var(--accent)]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1px] top-1 bottom-1 w-[2px] rounded-full bg-[var(--accent)]"
                  />
                )}
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
