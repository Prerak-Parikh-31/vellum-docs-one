'use client';

import { useState, Children, isValidElement, useId } from 'react';
import { motion } from 'motion/react';

export function Tab({ children }) {
  return <>{children}</>;
}

export function Tabs({ items = [], defaultIndex = 0, children }) {
  const tabsId = useId();
  const childArray = Children.toArray(children).filter(isValidElement);
  const labels =
    items.length > 0
      ? items
      : childArray.map((child, idx) => child.props?.label || `Tab ${idx + 1}`);

  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  const handleKeyDown = (event, idx) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveIndex((idx + 1) % labels.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveIndex((idx - 1 + labels.length) % labels.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(labels.length - 1);
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      <div
        role="tablist"
        aria-label="Documentation tabs"
        className="flex flex-wrap gap-1 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-2 pt-2"
      >
        {labels.map((label, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={`${label}-${idx}`}
              id={`${tabsId}-tab-${idx}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${tabsId}-panel-${idx}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer rounded-t-lg ${
                active
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              {label}
              {active && (
                <motion.span
                  layoutId={`tab-indicator-${tabsId}`}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)]"
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id={`${tabsId}-panel-${activeIndex}`}
        role="tabpanel"
        aria-labelledby={`${tabsId}-tab-${activeIndex}`}
        className="p-4 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
      >
        {childArray[activeIndex] || null}
      </div>
    </div>
  );
}
