'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Rocket, BookOpen, Layers, Code2, Library, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const ICON_MAP = {
  Rocket,
  BookOpen,
  Layers,
  Code2,
  Library,
  FileText,
};

export function SidebarNav({ sections = [], onNavigate }) {
  const pathname = usePathname();
  const [userToggled, setUserToggled] = useState({});

  const getSectionOpen = (section) => {
    const hasActiveChild = section.pages.some((p) => p.href === pathname);
    if (hasActiveChild && userToggled[section.slug] === undefined) {
      return true;
    }
    if (typeof userToggled[section.slug] === 'boolean') {
      return userToggled[section.slug];
    }
    return Boolean(section.defaultOpen);
  };

  const toggleSection = (section) => {
    const currentlyOpen = getSectionOpen(section);
    setUserToggled((prev) => ({ ...prev, [section.slug]: !currentlyOpen }));
  };

  return (
    <nav aria-label="Documentation sections" className="space-y-4">
      {sections.map((section) => {
        const isOpen = getSectionOpen(section);
        const Icon = ICON_MAP[section.icon] || FileText;
        const hasActiveChild = section.pages.some((p) => p.href === pathname);

        return (
          <div key={section.slug}>
            <button
              type="button"
              onClick={() => toggleSection(section)}
              aria-expanded={isOpen}
              aria-controls={`sidebar-group-${section.slug}`}
              className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                hasActiveChild
                  ? 'text-[var(--fg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 text-[var(--accent)]" />
                {section.title}
              </span>
              <ChevronRight
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  isOpen ? 'rotate-90' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.ul
                  id={`sidebar-group-${section.slug}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.18, ease: 'easeInOut' }}
                  className="mt-1 ml-2.5 overflow-hidden border-l border-[var(--border)] pl-2.5 space-y-0.5"
                >
                  {section.pages.map((page) => {
                    const active = pathname === page.href;
                    return (
                      <li key={page.href}>
                        <Link
                          href={page.href}
                          onClick={onNavigate}
                          aria-current={active ? 'page' : undefined}
                          className={`group relative flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[13.5px] transition-colors ${
                            active
                              ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                              : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]'
                          }`}
                        >
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute -left-[11px] top-1.5 bottom-1.5 w-[2px] rounded-full bg-[var(--accent)]"
                            />
                          )}
                          <span className="truncate">{page.title}</span>
                          {page.badge && (
                            <span className="ml-2 shrink-0 rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--fg-muted)] border border-[var(--border)]">
                              {page.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}
