'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  ChevronDown,
  Settings,
  Copy,
  Trash2,
  User,
  Check,
  Info,
  AlertTriangle,
  CheckCircle2,
  OctagonAlert,
  Bell,
} from 'lucide-react';

export function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="flex flex-col items-center gap-3 py-4">
      <button
        type="button"
        onClick={() => {
          setConfirmed(false);
          setOpen(true);
        }}
        className="inline-flex h-9 items-center rounded-lg bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-fg)] shadow-sm transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
      >
        Open Dialog Modal
      </button>
      {confirmed && (
        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
          Action confirmed inside modal.
        </span>
      )}

      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-lg)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id="demo-modal-title" className="!m-0 text-base font-semibold text-[var(--fg)]">
                    Publish Documentation Draft
                  </h3>
                  <p className="!mt-1.5 !mb-0 text-sm text-[var(--fg-muted)]">
                    This is an interactive sample dialog. Press Escape or click outside to dismiss.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="h-9 rounded-lg border border-[var(--border)] px-3.5 text-sm font-medium text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(true);
                    setOpen(false);
                  }}
                  className="h-9 rounded-lg bg-[var(--accent)] px-3.5 text-sm font-medium text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DropdownDemo() {
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState('None selected yet');
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    if (open) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleKey);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const items = [
    { label: 'Profile settings', Icon: User },
    { label: 'Workspace preferences', Icon: Settings },
    { label: 'Duplicate page', Icon: Copy },
    { label: 'Delete draft', Icon: Trash2, danger: true },
  ];

  return (
    <div className="flex flex-col items-center gap-3 py-6">
      <div ref={ref} className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="menu"
          aria-expanded={open}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-sm hover:bg-[var(--bg-subtle)] cursor-pointer"
        >
          Actions
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              role="menu"
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.96 }}
              transition={{ duration: 0.14 }}
              className="absolute left-1/2 top-[calc(100%+8px)] z-30 w-56 -translate-x-1/2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5 shadow-[var(--shadow-lg)]"
            >
              {items.map(({ label, Icon, danger }) => (
                <button
                  key={label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setLastAction(label);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                    danger
                      ? 'mt-1 border-t border-[var(--border)] pt-2.5 text-rose-600 hover:bg-rose-500/10 dark:text-rose-400'
                      : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="!m-0 text-xs text-[var(--fg-muted)]">
        Last selected: <strong className="text-[var(--fg)]">{lastAction}</strong>
      </p>
    </div>
  );
}

export function AlertDemo() {
  const initialAlerts = [
    {
      id: 'info',
      title: 'Update available',
      body: 'A new sample patch release (v1.0.1-sample) is ready for local preview.',
      Icon: Info,
      style: 'border-blue-500/30 bg-blue-50/70 text-blue-950 dark:bg-blue-950/35 dark:text-blue-100',
    },
    {
      id: 'success',
      title: 'Build succeeded',
      body: 'All 38 static documentation routes compiled cleanly.',
      Icon: CheckCircle2,
      style: 'border-emerald-500/30 bg-emerald-50/70 text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-100',
    },
    {
      id: 'warning',
      title: 'Rate limit approaching',
      body: 'Example placeholder API key has used 85% of its simulated quota.',
      Icon: AlertTriangle,
      style: 'border-amber-500/35 bg-amber-50/80 text-amber-950 dark:bg-amber-950/35 dark:text-amber-100',
    },
  ];
  const [visible, setVisible] = useState(initialAlerts.map((a) => a.id));

  return (
    <div className="space-y-3">
      {initialAlerts
        .filter((a) => visible.includes(a.id))
        .map(({ id, title, body, Icon, style }) => (
          <div
            key={id}
            role="alert"
            className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 text-sm ${style}`}
          >
            <div className="flex gap-2.5">
              <Icon className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="!m-0 font-semibold text-[13.5px]">{title}</p>
                <p className="!m-0 mt-0.5 text-xs opacity-85">{body}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setVisible((prev) => prev.filter((item) => item !== id))}
              aria-label={`Dismiss ${title}`}
              className="rounded p-1 opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      {visible.length < initialAlerts.length && (
        <button
          type="button"
          onClick={() => setVisible(initialAlerts.map((a) => a.id))}
          className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
        >
          Restore dismissed alerts
        </button>
      )}
    </div>
  );
}

export function TooltipDemo() {
  const [placement, setPlacement] = useState('top');
  const [show, setShow] = useState(false);

  const posMap = {
    top: 'bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2',
    bottom: 'top-[calc(100%+8px)] left-1/2 -translate-x-1/2',
    left: 'right-[calc(100%+8px)] top-1/2 -translate-y-1/2',
    right: 'left-[calc(100%+8px)] top-1/2 -translate-y-1/2',
  };

  return (
    <div className="flex flex-col items-center gap-5 py-6">
      <div className="flex flex-wrap gap-1.5">
        {['top', 'bottom', 'left', 'right'].map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => setPlacement(dir)}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium capitalize cursor-pointer ${
              placement === dir
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            {dir}
          </button>
        ))}
      </div>

      <div className="relative inline-flex">
        <button
          type="button"
          onMouseEnter={() => setShow(true)}
          onMouseLeave={() => setShow(false)}
          onFocus={() => setShow(true)}
          onBlur={() => setShow(false)}
          aria-describedby="demo-tooltip"
          className="inline-flex h-9 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-subtle)] cursor-pointer"
        >
          Hover or focus me
        </button>

        <AnimatePresence>
          {show && (
            <motion.div
              id="demo-tooltip"
              role="tooltip"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.12 }}
              className={`pointer-events-none absolute z-30 whitespace-nowrap rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900 ${posMap[placement]}`}
            >
              Shortcut: Ctrl+K ({placement})
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ToastDemo() {
  const [toasts, setToasts] = useState([]);

  const addToast = (kind) => {
    const id = Date.now() + Math.random();
    const map = {
      success: { title: 'Saved changes', body: 'Configuration persisted locally.', Icon: Check, color: 'text-emerald-500' },
      info: { title: 'Syncing index', body: 'Rebuilt search metadata cleanly.', Icon: Bell, color: 'text-blue-500' },
      warning: { title: 'Check env vars', body: 'NEXT_PUBLIC_SITE_URL is unset.', Icon: AlertTriangle, color: 'text-amber-500' },
      error: { title: 'Sample error', body: 'Simulated 429 rate-limit response.', Icon: OctagonAlert, color: 'text-rose-500' },
    };
    const next = { id, ...map[kind] };
    setToasts((prev) => [...prev.slice(-2), next]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-center gap-2 py-2">
        <button
          type="button"
          onClick={() => addToast('success')}
          className="h-9 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
        >
          Trigger Success
        </button>
        <button
          type="button"
          onClick={() => addToast('info')}
          className="h-9 rounded-lg bg-[var(--accent)] px-3 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] cursor-pointer"
        >
          Trigger Info
        </button>
        <button
          type="button"
          onClick={() => addToast('warning')}
          className="h-9 rounded-lg bg-amber-600 px-3 text-xs font-semibold text-white hover:bg-amber-700 cursor-pointer"
        >
          Trigger Warning
        </button>
        <button
          type="button"
          onClick={() => addToast('error')}
          className="h-9 rounded-lg bg-rose-600 px-3 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
        >
          Trigger Error
        </button>
      </div>

      <div className="min-h-[84px] space-y-2" aria-live="polite">
        <AnimatePresence>
          {toasts.length === 0 ? (
            <p className="!m-0 py-6 text-center text-xs text-[var(--fg-muted)]">
              Click any button above to enqueue a live toast notification (auto-dismisses after 3.5s).
            </p>
          ) : (
            toasts.map(({ id, title, body, Icon, color }) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24, scale: 0.95 }}
                transition={{ duration: 0.18 }}
                className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 shadow-[var(--shadow-md)]"
              >
                <div className="flex items-start gap-2.5">
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} />
                  <div>
                    <p className="!m-0 text-xs font-semibold text-[var(--fg)]">{title}</p>
                    <p className="!m-0 mt-0.5 text-xs text-[var(--fg-muted)]">{body}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setToasts((prev) => prev.filter((t) => t.id !== id))}
                  aria-label="Dismiss toast"
                  className="rounded p-0.5 text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
