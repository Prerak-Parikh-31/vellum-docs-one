'use client';

import { useState } from 'react';
import {
  Loader2,
  Plus,
  Mail,
  Eye,
  EyeOff,
  Search,
  X,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export function ButtonDemo() {
  const [variant, setVariant] = useState('primary');
  const [size, setSize] = useState('md');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);

  const variantClasses = {
    primary: 'bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] border-transparent shadow-sm',
    secondary: 'bg-[var(--bg-subtle)] text-[var(--fg)] border-[var(--border)] hover:bg-[var(--border)]/50',
    outline: 'bg-transparent text-[var(--fg)] border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]',
    ghost: 'bg-transparent text-[var(--fg-secondary)] border-transparent hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]',
    danger: 'bg-rose-600 text-white border-transparent hover:bg-rose-700',
  };

  const sizeClasses = {
    sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
    md: 'h-9 px-4 text-sm rounded-lg gap-2',
    lg: 'h-11 px-5 text-base rounded-xl gap-2',
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-2.5 text-xs">
        <label className="flex items-center gap-1.5 font-medium text-[var(--fg-secondary)]">
          Variant:
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-[var(--fg)]"
          >
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="outline">Outline</option>
            <option value="ghost">Ghost</option>
            <option value="danger">Danger</option>
          </select>
        </label>
        <label className="flex items-center gap-1.5 font-medium text-[var(--fg-secondary)]">
          Size:
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-[var(--fg)]"
          >
            <option value="sm">Small</option>
            <option value="md">Medium</option>
            <option value="lg">Large</option>
          </select>
        </label>
        <label className="inline-flex items-center gap-1.5 text-[var(--fg-secondary)] cursor-pointer ml-1">
          <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />
          Loading
        </label>
        <label className="inline-flex items-center gap-1.5 text-[var(--fg-secondary)] cursor-pointer">
          <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
          Disabled
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 py-4">
        <button
          type="button"
          disabled={disabled || loading}
          onClick={() => setClicks((c) => c + 1)}
          className={`inline-flex items-center justify-center border font-medium transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]}`}
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          {loading ? 'Saving…' : 'Create Project'}
        </button>

        <button
          type="button"
          onClick={() => setClicks(0)}
          className="text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
        >
          Clicks: <strong className="text-[var(--fg)]">{clicks}</strong> (reset)
        </button>
      </div>
    </div>
  );
}

export function InputDemo() {
  const [email, setEmail] = useState('dev@example.com');
  const [password, setPassword] = useState('sample-pass-123');
  const [showPass, setShowPass] = useState(false);
  const [query, setQuery] = useState('');

  const emailInvalid = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div className="mx-auto max-w-md space-y-4">
      <div>
        <label htmlFor="demo-email" className="mb-1.5 block text-xs font-semibold text-[var(--fg)]">
          Email address
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
          <input
            id="demo-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={emailInvalid}
            placeholder="you@example.com"
            className={`w-full rounded-lg border bg-[var(--bg)] py-2 pl-9 pr-9 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none focus:ring-2 ${
              emailInvalid
                ? 'border-rose-500 focus:ring-rose-500/30'
                : 'border-[var(--border)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/25'
            }`}
          />
          {email && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2">
              {emailInvalid ? (
                <AlertCircle className="h-4 w-4 text-rose-500" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              )}
            </span>
          )}
        </div>
        <p className={`mt-1 text-xs ${emailInvalid ? 'text-rose-500' : 'text-[var(--fg-muted)]'}`}>
          {emailInvalid ? 'Enter a valid email format (example@domain.com).' : 'Looks valid!'}
        </p>
      </div>

      <div>
        <label htmlFor="demo-password" className="mb-1.5 block text-xs font-semibold text-[var(--fg)]">
          Password
        </label>
        <div className="relative">
          <input
            id="demo-password"
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] py-2 pl-3 pr-10 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
          />
          <button
            type="button"
            onClick={() => setShowPass((s) => !s)}
            aria-label={showPass ? 'Hide password' : 'Show password'}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
          >
            {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="demo-search" className="mb-1.5 block text-xs font-semibold text-[var(--fg)]">
          Filter search
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
          <input
            id="demo-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to filter..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] py-2 pl-9 pr-9 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function CardDemo() {
  const [selected, setSelected] = useState('pro');

  const cards = [
    {
      id: 'starter',
      badge: 'Free',
      title: 'Starter Workspace',
      metric: '5 docs',
      description: 'Ideal for prototyping personal documentation sites locally.',
    },
    {
      id: 'pro',
      badge: 'Popular',
      title: 'Team Workspace',
      metric: 'Unlimited',
      description: 'Sample collaborative tier with shared themes and preview builds.',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {cards.map((card) => {
        const isSelected = selected === card.id;
        return (
          <button
            key={card.id}
            type="button"
            onClick={() => setSelected(card.id)}
            aria-pressed={isSelected}
            className={`group flex flex-col rounded-xl border p-5 text-left transition-all hover:-translate-y-0.5 cursor-pointer ${
              isSelected
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]/50 shadow-[var(--shadow-md)]'
                : 'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-sm)]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg)] border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                <Sparkles className="h-3 w-3" />
                {card.badge}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <h4 className="!mt-4 !mb-1 text-base font-semibold text-[var(--fg)]">{card.title}</h4>
            <p className="!m-0 text-2xl font-bold tracking-tight text-[var(--fg)]">{card.metric}</p>
            <p className="!mt-2 !mb-0 text-xs leading-relaxed text-[var(--fg-muted)]">
              {card.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}

export function BadgeDemo() {
  const [tags, setTags] = useState(['Next.js', 'MDX', 'Tailwind', 'Shiki']);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--fg-secondary)]">
          Neutral
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          Beta
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Operational
        </span>
        <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
          Deprecated
        </span>
        <span className="inline-flex items-center rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
          Breaking
        </span>
      </div>

      <div className="border-t border-[var(--border)] pt-4">
        <p className="!mt-0 !mb-2 text-xs text-[var(--fg-muted)]">Removable tag badges:</p>
        <div className="flex flex-wrap items-center gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-xs font-medium text-[var(--fg)]"
            >
              {tag}
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                className="rounded p-0.5 text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
          {tags.length < 4 && (
            <button
              type="button"
              onClick={() => setTags(['Next.js', 'MDX', 'Tailwind', 'Shiki'])}
              className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
            >
              Restore tags
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
