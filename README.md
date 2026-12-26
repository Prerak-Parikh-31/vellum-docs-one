# Vellum Docs

A complete, modern, responsive developer documentation website built from scratch with **Next.js App Router**, **JavaScript ES6+ only** (no TypeScript), **Tailwind CSS**, **CSS Modules**, **MDX**, **next-themes**, **Motion for React**, **Lucide React**, **Shiki**, **Mermaid**, and a build-time full-text **MDX Search** index.

> **Sample Documentation Notice:** Where real product details were not provided, this repository uses **Vellum** as an illustrative example product. All API endpoints (`https://api.example.com/v1`), keys, and payloads are placeholder examples only.

## Features

- **Pure JavaScript ES6+** — strictly `.js`, `.jsx`, and `.mjs` application files (`jsconfig.json` path aliases).
- **Three-Column Responsive Layout** — sticky left collapsible sidebar, focused MDX reading column, sticky scroll-spy Table of Contents (`IntersectionObserver`).
- **Mobile Optimized** — accessible slide-over navigation drawer, collapsible mobile "On this page" TOC, horizontal scroll inside code blocks and wide tables.
- **38 Complete MDX Pages** across Getting Started (7), Guides (6), Components (13), API Reference (6), and Resources (6).
- **13 Interactive Component Previews** with Preview / Code tabs, copy button, live variants/sizes/states controls, accessibility notes, and Props reference tables.
- **Dual-Theme Shiki Code Blocks** (`github-light` / `github-dark-dimmed`) with language labels, filenames, line numbers, highlighted lines, and copy-success notifications.
- **Theme-Aware Mermaid Diagrams** rendered client-side on demand.
- **Instant Documentation Search (`Ctrl+K` / `⌘K`)** with lazy-loaded build-time MDX index (`public/search-index.json`), match highlighting, search suggestions, empty states, and full keyboard navigation.
- **Light / Dark / System Themes** via `next-themes` with zero hydration flash.
- **SEO & Accessibility** — dynamic metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, optional canonical URLs, skip-to-content link, visible focus states, ARIA dialogs, and `prefers-reduced-motion`.

## Local Development

### Prerequisites
- Node.js 18.18+ (20 LTS or 22/24 recommended)
- npm 9+

### Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the site.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Regenerates `public/search-index.json` (`predev`) and starts Next.js dev server |
| `npm run build:search` | Rebuilds `public/search-index.json` from all `content/docs/**/*.mdx` files |
| `npm run lint` | Runs ESLint across the project |
| `npm run build` | Regenerates search index (`prebuild`) and creates an optimized production build |
| `npm run start` | Serves the production build locally |

## Adding, Editing, or Reordering Documentation Pages

1. Create or edit any `.mdx` file under `content/docs/<section>/<slug>.mdx`:

```markdown
---
title: My New Page
description: Brief summary shown in the page header, search results, and metadata.
badge: New
keywords: [example, topic]
---

## Section Heading

Write Markdown, Shiki code blocks, Mermaid diagrams, or MDX components here.
```

2. To control sidebar order and Prev/Next pagination, update the `pages` array inside `content/docs/<section>/_meta.json`.
3. To add a new top-level section, create `content/docs/<new-section>/_meta.json` and append `<new-section>` to `sectionOrder` in `lib/site-config.js`.
4. Run `npm run build:search` (or restart `npm run dev`) so global search indexes your new page immediately.

## Folder Structure

- `app/` — Next.js App Router pages, root layout, global CSS, `sitemap.js`, `robots.js`, `not-found.jsx`
- `components/` — Header, Footer, Sidebar, SearchModal, TableOfContents, ThemeSwitcher, Breadcrumb, Pagination, DocsShell, BackToTop, CSS Modules
- `components/mdx/` — Server-rendered Shiki `CodeBlock`, `MermaidDiagram`, `Callout`, `Tabs`, `Steps`, `PropsTable`, `CardGrid`, `ComponentPreview`, `MdxComponents`
- `components/demos/` — 13 interactive UI component demos registered in `DemoRegistry.jsx`
- `content/docs/` — 38 independent MDX files organized into 5 sections with `_meta.json`
- `lib/` — Filesystem navigation/TOC builder (`docs.js`), MDX compiler (`mdx.jsx`), Shiki highlighter (`shiki.js`), branding config (`site-config.js`)
- `scripts/build-search-index.mjs` — Build-time MDX search indexer outputting `public/search-index.json`

## Environment Variables (Optional)

Create `.env.local` to enable canonical URLs and absolute sitemap/robots URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://docs.example.com
```

## Deploying via GitHub and Vercel

1. Push the repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial Vellum Docs site"
   git remote add origin https://github.com/<your-username>/vellum-docs.git
   git push -u origin main
   ```
2. Import the GitHub repository in Vercel (**Add New → Project**).
3. Optionally configure `NEXT_PUBLIC_SITE_URL` in Vercel project settings.
4. Vercel automatically runs `prebuild` (`scripts/build-search-index.mjs`) followed by `next build`.

> Do not publish publicly or enable paid services without approval.
