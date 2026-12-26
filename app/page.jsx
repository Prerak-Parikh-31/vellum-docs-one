import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Layers,
  Library,
  Rocket,
  Search,
  Sparkles,
  SunMoon,
  Terminal,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { siteConfig } from '@/lib/site-config';
import { getDocsNavigation } from '@/lib/docs';
import { LandingPreview } from '@/components/LandingPreview';

const SECTION_ICONS = {
  'getting-started': Rocket,
  guides: BookOpen,
  components: Layers,
  'api-reference': Code2,
  resources: Library,
};

export default function HomePage() {
  const sections = getDocsNavigation();
  const totalPages = sections.reduce((sum, s) => sum + s.pages.length, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {/* Hero section */}
        <section className="relative overflow-hidden border-b border-[var(--border)]">
          <div
            aria-hidden="true"
            className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-[0.38] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-[0.09] blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-28">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-medium text-[var(--fg-secondary)] shadow-[var(--shadow-sm)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Sample developer documentation starter · {totalPages} MDX pages</span>
            </div>

            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Documentation designed for{' '}
              <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400 bg-clip-text text-transparent">
                clarity and speed
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
              Explore {siteConfig.name} — a complete Next.js App Router documentation site written in pure JavaScript ES6+ with MDX authoring, Shiki highlighting, live interactive component previews, Mermaid diagrams, and instant full-text search.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/docs/getting-started/introduction"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-fg)] shadow-sm transition-all hover:bg-[var(--accent-hover)] hover:-translate-y-0.5"
              >
                Read the Docs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/docs/components/buttons"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 text-sm font-semibold text-[var(--fg)] transition-all hover:bg-[var(--bg-subtle)] hover:-translate-y-0.5"
              >
                Browse Components
              </Link>
            </div>

            <p className="mt-5 text-xs text-[var(--fg-muted)]">
              Press <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono">Ctrl</kbd> + <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono">K</kbd> anytime to search documentation. All API examples use illustrative placeholder URLs.
            </p>
          </div>
        </section>

        {/* Interactive feature highlights */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                Icon: Search,
                title: 'Instant Search',
                desc: 'Build-time MDX full-text index with match highlighting, suggestions, and keyboard navigation.',
              },
              {
                Icon: Terminal,
                title: 'Shiki Code Blocks',
                desc: 'Light and dark dual syntax themes, line numbers, highlighted lines, filenames, and copy feedback.',
              },
              {
                Icon: SunMoon,
                title: 'Adaptive Themes',
                desc: 'Light, dark, and system theme detection powered by next-themes with zero hydration flash.',
              },
              {
                Icon: ShieldCheck,
                title: 'Accessible First',
                desc: 'Semantic HTML, skip links, focus rings, ARIA dialogs, and reduced-motion support.',
              },
            ].map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-all hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-sm)]"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="mt-4 text-sm font-semibold text-[var(--fg)]">{title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mini interactive live demo banner */}
        <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  <Zap className="h-3 w-3" />
                  Interactive Previews
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                  Test live components directly inside MDX
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  Every UI component page includes working interactive controls, Preview/Code tabs, copyable source snippets, accessibility guidance, and a complete props reference table.
                </p>
                <div className="mt-6">
                  <Link
                    href="/docs/components/buttons"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    Explore 13 interactive components
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 lg:border-l lg:border-t-0">
                <LandingPreview />
              </div>
            </div>
          </div>
        </section>

        {/* Explore all sections */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--fg)]">
                Explore documentation
              </h2>
              <p className="mt-1 text-sm text-[var(--fg-muted)]">
                Jump directly into any of the {sections.length} automatically generated sections.
              </p>
            </div>
            <Link
              href="/docs/getting-started/quick-start"
              className="text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              Quick Start →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => {
              const Icon = SECTION_ICONS[section.slug] || BookOpen;
              const firstPage = section.pages[0];
              return (
                <Link
                  key={section.slug}
                  href={firstPage ? firstPage.href : '/docs'}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-all hover:border-[var(--accent)] hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--fg-muted)]">
                        {section.pages.length} pages
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                      {section.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {section.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                    Open section
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
