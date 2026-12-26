import { Children, isValidElement, cloneElement } from 'react';

export function Step({ title, stepNumber, children }) {
  return (
    <div className="relative pl-10 pb-7 last:pb-0">
      <div
        aria-hidden="true"
        className="absolute left-0 top-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-xs font-semibold text-[var(--fg)] shadow-[var(--shadow-sm)]"
      >
        {stepNumber}
      </div>
      {title && <h3 className="!mt-0 !mb-2 text-base font-semibold text-[var(--fg)]">{title}</h3>}
      <div className="[&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
    </div>
  );
}

export function Steps({ children }) {
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <div className="relative my-6 before:absolute before:left-[13px] before:top-3 before:bottom-3 before:w-[1px] before:bg-[var(--border)]">
      {items.map((child, idx) =>
        cloneElement(child, { stepNumber: child.props?.stepNumber ?? idx + 1 })
      )}
    </div>
  );
}
