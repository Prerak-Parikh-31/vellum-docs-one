import { notFound } from 'next/navigation';
import { Clock, Info } from 'lucide-react';
import { getDocBySlug } from '@/lib/docs';
import { renderMdx } from '@/lib/mdx';
import { siteConfig } from '@/lib/site-config';
import { Breadcrumb } from '@/components/Breadcrumb';
import { TableOfContents } from '@/components/TableOfContents';
import { Pagination } from '@/components/Pagination';
import { PageTransition } from '@/components/PageTransition';
import styles from '@/components/DocsLayout.module.css';

function resolveSlugParts(query) {
  if (!query) return null;
  if (typeof query.section === 'string' && typeof query.page === 'string') {
    return [query.section, query.page];
  }
  if (typeof query.slug === 'string' && query.slug.length > 0) {
    return query.slug.split('/').filter(Boolean);
  }
  if (Array.isArray(query.slug) && query.slug.length > 0) {
    return query.slug.filter(Boolean);
  }
  return null;
}

export async function generateMetadata({ searchParams }) {
  const query = await searchParams;
  const slugParts = resolveSlugParts(query);
  const doc = slugParts ? getDocBySlug(slugParts) : null;
  if (!doc) {
    return { title: 'Page Not Found' };
  }

  const canonical = siteConfig.url ? `${siteConfig.url}${doc.href}` : undefined;
  return {
    title: doc.title,
    description: doc.description || `${doc.title} — ${doc.sectionTitle} documentation.`,
    keywords: doc.keywords,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title: `${doc.title} | ${siteConfig.name}`,
      description: doc.description,
      type: 'article',
      ...(canonical ? { url: canonical } : {}),
    },
  };
}

export default async function DocPage({ searchParams }) {
  const query = await searchParams;
  const slugParts = resolveSlugParts(query);
  const doc = slugParts ? getDocBySlug(slugParts) : null;

  if (!doc) {
    notFound();
  }

  const mdxContent = await renderMdx(doc.content);

  const breadcrumbs = [
    { label: 'Docs', href: '/docs/getting-started/introduction' },
    { label: doc.sectionTitle, href: `/docs/${doc.section}/${doc.slug}` },
    { label: doc.title },
  ];

  const prevLink = doc.prev
    ? { href: doc.prev.href, title: doc.prev.title, sectionTitle: doc.prev.sectionTitle }
    : null;
  const nextLink = doc.next
    ? { href: doc.next.href, title: doc.next.title, sectionTitle: doc.next.sectionTitle }
    : null;

  return (
    <>
      <main id="main-content" className={styles.mainColumn}>
        <div className={styles.articleContainer}>
          <PageTransition>
            <Breadcrumb items={breadcrumbs} />

            {/* Header metadata */}
            <header className="mb-8 border-b border-[var(--border)] pb-6">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {doc.sectionTitle}
                </span>
                {doc.badge && (
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-medium text-[var(--fg-muted)]">
                    {doc.badge}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[var(--fg-muted)]">
                  <Clock className="h-3 w-3" />
                  {doc.readingTime} min read
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
                {doc.title}
              </h1>

              {doc.description && (
                <p className="mt-3 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[17px]">
                  {doc.description}
                </p>
              )}

              {doc.section === 'api-reference' && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-50/70 px-3 py-1.5 text-xs text-amber-950 dark:bg-amber-950/35 dark:text-amber-100">
                  <Info className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  Illustrative sample API documentation using placeholder host{' '}
                  <code className="font-mono font-semibold">api.example.com</code>.
                </div>
              )}
            </header>

            {/* Mobile collapsible TOC */}
            <TableOfContents headings={doc.headings} variant="mobile" />

            {/* MDX article body */}
            <article className="docs-prose">{mdxContent}</article>

            <Pagination prev={prevLink} next={nextLink} />
          </PageTransition>
        </div>
      </main>

      <aside className={`${styles.rightSidebar} subtle-scroll`} aria-label="On this page">
        <TableOfContents headings={doc.headings} variant="desktop" />
      </aside>
    </>
  );
}
