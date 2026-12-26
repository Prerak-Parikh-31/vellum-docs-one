import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';
import { siteConfig } from './site-config.js';

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'docs');

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function titleFromSlug(slug) {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Extract h2 and h3 headings from raw MDX content using the same slugger as rehype-slug.
 * Ignores headings inside fenced code blocks.
 */
export function extractHeadings(source) {
  const headings = [];
  const slugger = new GithubSlugger();
  const lines = source.split(/\r?\n/);
  let inCodeFence = false;
  let fenceMarker = '';

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const fenceMatch = line.match(/^(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inCodeFence) {
        inCodeFence = true;
        fenceMarker = marker;
      } else if (marker === fenceMarker) {
        inCodeFence = false;
        fenceMarker = '';
      }
      continue;
    }
    if (inCodeFence) continue;

    const headingMatch = rawLine.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (!headingMatch) continue;

    const level = headingMatch[1].length;
    const rawText = headingMatch[2]
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_~]/g, '')
      .trim();

    if (!rawText) continue;
    headings.push({
      id: slugger.slug(rawText),
      text: rawText,
      level,
    });
  }

  return headings;
}

/**
 * Estimate reading time in minutes (minimum 1 min).
 */
export function estimateReadingTime(source) {
  const cleaned = source
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>|[\]()]/g, ' ');
  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function getSectionEntries(sectionDir, sectionSlug) {
  const meta = readJsonIfExists(path.join(sectionDir, '_meta.json')) || {};
  const orderedKeys = Array.isArray(meta.pages) ? meta.pages : [];
  const files = fs
    .readdirSync(sectionDir)
    .filter((file) => file.endsWith('.mdx'));

  const pageMap = new Map();

  for (const file of files) {
    const pageSlug = file.replace(/\.mdx$/, '');
    const fullPath = path.join(sectionDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(raw);
    const slugParts = [sectionSlug, pageSlug];
    const href = `/docs/${slugParts.join('/')}`;

    pageMap.set(pageSlug, {
      slug: pageSlug,
      section: sectionSlug,
      sectionTitle: meta.title || siteConfig.sectionMeta[sectionSlug]?.title || titleFromSlug(sectionSlug),
      slugParts,
      href,
      title: data.title || titleFromSlug(pageSlug),
      description: data.description || '',
      order: typeof data.order === 'number' ? data.order : 999,
      badge: data.badge || null,
      keywords: Array.isArray(data.keywords) ? data.keywords : [],
      updatedAt: data.updatedAt || null,
      readingTime: estimateReadingTime(content),
      filePath: fullPath,
    });
  }

  const orderedPages = [];
  for (const key of orderedKeys) {
    if (pageMap.has(key)) {
      orderedPages.push(pageMap.get(key));
      pageMap.delete(key);
    }
  }

  const remaining = Array.from(pageMap.values()).sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return a.title.localeCompare(b.title);
  });

  return {
    slug: sectionSlug,
    title: meta.title || siteConfig.sectionMeta[sectionSlug]?.title || titleFromSlug(sectionSlug),
    description: meta.description || siteConfig.sectionMeta[sectionSlug]?.description || '',
    icon: meta.icon || siteConfig.sectionMeta[sectionSlug]?.icon || 'FileText',
    defaultOpen: meta.defaultOpen !== undefined ? meta.defaultOpen : true,
    pages: [...orderedPages, ...remaining],
  };
}

let cachedTree = null;

export function getDocsNavigation() {
  if (process.env.NODE_ENV === 'production' && cachedTree) {
    return cachedTree;
  }

  if (!fs.existsSync(CONTENT_ROOT)) {
    return [];
  }

  const dirs = fs
    .readdirSync(CONTENT_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const sectionOrder = siteConfig.sectionOrder;
  const sortedDirs = [...dirs].sort((a, b) => {
    const idxA = sectionOrder.indexOf(a);
    const idxB = sectionOrder.indexOf(b);
    if (idxA === -1 && idxB === -1) return a.localeCompare(b);
    if (idxA === -1) return 1;
    if (idxB === -1) return -1;
    return idxA - idxB;
  });

  const tree = sortedDirs.map((dir) =>
    getSectionEntries(path.join(CONTENT_ROOT, dir), dir)
  );

  if (process.env.NODE_ENV === 'production') {
    cachedTree = tree;
  }
  return tree;
}

export function getAllDocsFlat() {
  return getDocsNavigation().flatMap((section) => section.pages);
}

export function getAllDocSlugParams() {
  return getAllDocsFlat().map((doc) => ({ slug: doc.slugParts }));
}

export function getDocBySlug(slugParts) {
  if (!Array.isArray(slugParts) || slugParts.length === 0) return null;
  const targetHref = `/docs/${slugParts.join('/')}`;
  const allDocs = getAllDocsFlat();
  const index = allDocs.findIndex((doc) => doc.href === targetHref);
  if (index === -1) return null;

  const entry = allDocs[index];
  const raw = fs.readFileSync(entry.filePath, 'utf8');
  const { data, content } = matter(raw);
  const headings = extractHeadings(content);

  return {
    ...entry,
    frontmatter: data,
    content,
    headings,
    prev: index > 0 ? allDocs[index - 1] : null,
    next: index < allDocs.length - 1 ? allDocs[index + 1] : null,
  };
}
