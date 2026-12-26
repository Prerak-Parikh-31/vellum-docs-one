'use client';

import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ArrowUpDown, Search } from 'lucide-react';

export function TabsDemo() {
  const [active, setActive] = useState('overview');
  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: 'Tabs organize related documentation content into switchable panels without leaving the page.',
    },
    {
      id: 'install',
      label: 'CLI Setup',
      content: 'Run npm run build:search whenever you add new MDX files outside of dev or build scripts.',
    },
    {
      id: 'a11y',
      label: 'Accessibility',
      content: 'Use Left/Right arrow keys while focused on a tab trigger to move cleanly between panels.',
    },
  ];

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      setActive(tabs[(idx + 1) % tabs.length].id);
    } else if (e.key === 'ArrowLeft') {
      setActive(tabs[(idx - 1 + tabs.length) % tabs.length].id);
    }
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
      <div role="tablist" aria-label="Sample component tabs" className="flex border-b border-[var(--border)] bg-[var(--bg-subtle)] px-2 pt-2 gap-1">
        {tabs.map((tab, idx) => {
          const isSelected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                isSelected ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              {tab.label}
              {isSelected && (
                <motion.span
                  layoutId="demo-tab-line"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)]"
                />
              )}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="p-4 text-sm text-[var(--fg-secondary)]">
        {tabs.find((t) => t.id === active)?.content}
      </div>
    </div>
  );
}

export function AccordionDemo() {
  const [openId, setOpenId] = useState('item-1');
  const items = [
    {
      id: 'item-1',
      title: 'How are documentation routes generated?',
      body: 'Every .mdx file placed inside content/docs/<section>/<page>.mdx is automatically discovered and statically generated via generateStaticParams().',
    },
    {
      id: 'item-2',
      title: 'Can I reorder pages without editing React code?',
      body: 'Yes! Update the pages array inside each section folder’s _meta.json file to reorder sidebar links and Prev/Next pagination.',
    },
    {
      id: 'item-3',
      title: 'Does it respect prefers-reduced-motion?',
      body: 'All Motion transitions are wrapped in <MotionConfig reducedMotion="user"> alongside CSS reduced-motion rules.',
    },
  ];

  return (
    <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-[var(--fg)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              {item.title}
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="overflow-hidden"
                >
                  <p className="!m-0 px-4 pb-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {item.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function NavigationDemo() {
  const [active, setActive] = useState('Overview');
  const links = ['Overview', 'Guides', 'Components', 'API', 'Changelog'];

  return (
    <div className="space-y-4">
      <nav
        aria-label="Sample horizontal navigation"
        className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-1.5"
      >
        {links.map((label) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setActive(label)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isActive ? 'text-[var(--accent)]' : 'text-[var(--fg-secondary)] hover:text-[var(--fg)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="demo-nav-pill"
                  className="absolute inset-0 rounded-lg bg-[var(--bg)] shadow-sm border border-[var(--border)]"
                  transition={{ duration: 0.16 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </nav>
      <p className="!m-0 text-center text-xs text-[var(--fg-muted)]">
        Active route preview: <strong className="text-[var(--fg)]">/docs/{active.toLowerCase()}</strong>
      </p>
    </div>
  );
}

const SAMPLE_ROWS = [
  { name: 'Button', category: 'Actions', status: 'Stable', version: '1.0.0' },
  { name: 'Modal', category: 'Overlay', status: 'Stable', version: '1.0.0' },
  { name: 'Toast', category: 'Feedback', status: 'Beta', version: '0.9.4' },
  { name: 'DataTable', category: 'Data Display', status: 'Draft', version: '0.4.0' },
  { name: 'Dropdown', category: 'Overlay', status: 'Stable', version: '1.0.0' },
];

export function TableDemo() {
  const [filter, setFilter] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const rows = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return SAMPLE_ROWS.filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    ).sort((a, b) => (sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
  }, [filter, sortAsc]);

  const badgeStyle = {
    Stable: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    Beta: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30',
    Draft: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
  };

  return (
    <div className="space-y-3">
      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--fg-muted)]" />
        <input
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter components..."
          aria-label="Filter table rows"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] py-1.5 pl-8 pr-3 text-xs text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border)]">
        <div className="subtle-scroll overflow-x-auto">
          <table className="w-full min-w-[440px] border-collapse text-left text-xs">
            <thead className="bg-[var(--bg-subtle)] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              <tr>
                <th className="border-b border-[var(--border)] px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => setSortAsc((prev) => !prev)}
                    className="inline-flex items-center gap-1 hover:text-[var(--fg)] cursor-pointer"
                  >
                    Component
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="border-b border-[var(--border)] px-4 py-2.5">Category</th>
                <th className="border-b border-[var(--border)] px-4 py-2.5">Status</th>
                <th className="border-b border-[var(--border)] px-4 py-2.5">Version</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-[var(--fg-muted)]">
                    No matching components.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.name} className="hover:bg-[var(--bg-subtle)]/50">
                    <td className="px-4 py-2.5 font-semibold text-[var(--fg)]">{row.name}</td>
                    <td className="px-4 py-2.5 text-[var(--fg-secondary)]">{row.category}</td>
                    <td className="px-4 py-2.5">
                      <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${badgeStyle[row.status]}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[var(--fg-muted)]">{row.version}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
