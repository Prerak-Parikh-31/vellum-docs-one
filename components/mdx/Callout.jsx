import { Info, AlertTriangle, Lightbulb, OctagonAlert, FileText } from 'lucide-react';

const VARIANTS = {
  info: {
    Icon: Info,
    label: 'Information',
    classes:
      'border-blue-500/30 bg-blue-50/70 text-blue-950 dark:border-blue-400/30 dark:bg-blue-950/35 dark:text-blue-100',
    iconClass: 'text-blue-600 dark:text-blue-400',
  },
  note: {
    Icon: FileText,
    label: 'Note',
    classes:
      'border-indigo-500/30 bg-indigo-50/70 text-indigo-950 dark:border-indigo-400/30 dark:bg-indigo-950/35 dark:text-indigo-100',
    iconClass: 'text-indigo-600 dark:text-indigo-400',
  },
  tip: {
    Icon: Lightbulb,
    label: 'Tip',
    classes:
      'border-emerald-500/30 bg-emerald-50/70 text-emerald-950 dark:border-emerald-400/30 dark:bg-emerald-950/35 dark:text-emerald-100',
    iconClass: 'text-emerald-600 dark:text-emerald-400',
  },
  warning: {
    Icon: AlertTriangle,
    label: 'Warning',
    classes:
      'border-amber-500/35 bg-amber-50/80 text-amber-950 dark:border-amber-400/30 dark:bg-amber-950/35 dark:text-amber-100',
    iconClass: 'text-amber-600 dark:text-amber-400',
  },
  danger: {
    Icon: OctagonAlert,
    label: 'Danger',
    classes:
      'border-rose-500/35 bg-rose-50/80 text-rose-950 dark:border-rose-400/30 dark:bg-rose-950/35 dark:text-rose-100',
    iconClass: 'text-rose-600 dark:text-rose-400',
  },
};

export function Callout({ type = 'info', title, children }) {
  const variant = VARIANTS[type] || VARIANTS.info;
  const { Icon } = variant;

  return (
    <aside
      role="note"
      className={`my-5 flex gap-3 rounded-xl border p-4 text-[14.5px] leading-relaxed ${variant.classes}`}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${variant.iconClass}`} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {title ? (
          <p className="!my-0 !mb-1 text-sm font-semibold">{title}</p>
        ) : (
          <span className="sr-only">{variant.label}: </span>
        )}
        <div className="[&>p:first-child]:mt-0 [&>p:last-child]:mb-0">{children}</div>
      </div>
    </aside>
  );
}
