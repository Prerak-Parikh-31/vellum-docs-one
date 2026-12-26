'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { Header } from './Header';
import { SidebarNav } from './Sidebar';
import { Logo } from './Logo';
import { siteConfig } from '@/lib/site-config';
import { BackToTop } from './BackToTop';
import { Footer } from './Footer';
import styles from './DocsLayout.module.css';

export function DocsShell({ sections = [], children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header
        showMobileNavTrigger
        mobileNavOpen={drawerOpen}
        onToggleMobileNav={() => setDrawerOpen((prev) => !prev)}
      />

      {/* Mobile accessible navigation drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Documentation navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 flex w-[290px] max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-lg)]"
            >
              <div className="flex h-[var(--header-height)] items-center justify-between border-b border-[var(--border)] px-4">
                <div className="inline-flex items-center gap-2">
                  <Logo className="h-6 w-6" />
                  <span className="text-sm font-bold text-[var(--fg)]">{siteConfig.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="subtle-scroll flex-1 overflow-y-auto px-3 py-5">
                <SidebarNav sections={sections} onNavigate={() => setDrawerOpen(false)} />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Three-column documentation grid */}
      <div className={`${styles.docsShell} flex-1`}>
        <aside className={`${styles.leftSidebar} subtle-scroll`} aria-label="Documentation sidebar">
          <SidebarNav sections={sections} />
        </aside>

        {children}
      </div>

      <Footer />
      <BackToTop />
    </div>
  );
}
