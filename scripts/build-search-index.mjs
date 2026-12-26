import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'docs');
const OUTPUT_FILE = path.join(process.cwd(), 'public', 'search-index.json');

const SECTION_TITLES = {
  'getting-started': 'Getting Started',
  guides: 'Guides',
  components: 'Components',
  'api-reference': 'API Reference',
  resources: 'Resources',
};

function stripMdx(raw) {
  return raw
    // Remove fenced code block markers while keeping code tokens lightly searchable
    .replace(/```mermaid[\s\S]*?```/g, ' ')
    .replace(/```[a-zA-Z0-9_-]*[^\n]*\n([\s\S]*?)```/g, (_, code) => ` ${code.slice(0, 260)} `)
    // Remove JSX self-closing tags and HTML comments
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<ComponentPreview[\s\S]*?\/>/g, ' ')
    .replace(/<PropsTable[\s\S]*?\/>/g, ' ')
    .replace(/<MermaidDiagram[\s\S]*?\/>/g, ' ')
    .replace(/<\/?[A-Z][A-Za-z0-9]*[^>]*>/g, ' ')
    .replace(/<\/?[a-z][a-z0-9-]*[^>]*>/g, ' ')
    // Remove markdown link URLs, keep text
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Remove headings symbols, formatting chars
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~`>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractHeadings(source) {
  const headings = [];
  const slugger = new GithubSlugger();
  const lines = source.split(/\r?\n/);
  let inCodeFence = false;
  let fenceMarker = '';

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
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

    const match = rawLine.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (!match) continue;
    const text = match[2]
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_~]/g, '')
      .trim();
    if (!text) continue;
    headings.push({
      id: slugger.slug(text),
      text,
      level: match[1].length,
    });
  }

  return headings;
}

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return {};
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return {};
  }
}

function buildIndex() {
  const entries = [];
  if (!fs.existsSync(CONTENT_ROOT)) {
    fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ generatedAt: new Date().toISOString(), items: [] }, null, 2));
    console.log('[search-index] No content/docs directory found. Wrote empty index.');
    return;
  }

  const sections = fs
    .readdirSync(CONTENT_ROOT, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name);

  for (const section of sections) {
    const sectionDir = path.join(CONTENT_ROOT, section);
    const meta = readJsonIfExists(path.join(sectionDir, '_meta.json'));
    const sectionTitle = meta.title || SECTION_TITLES[section] || section;
    const files = fs
      .readdirSync(sectionDir)
      .filter((file) => file.endsWith('.mdx'))
      .sort();

    for (const file of files) {
      const slug = file.replace(/\.mdx$/, '');
      const fullPath = path.join(sectionDir, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(raw);
      const headings = extractHeadings(content);
      const bodyText = stripMdx(content);

      entries.push({
        id: `${section}/${slug}`,
        href: `/docs/${section}/${slug}`,
        title: data.title || slug,
        description: data.description || '',
        section: sectionTitle,
        sectionSlug: section,
        keywords: Array.isArray(data.keywords) ? data.keywords : [],
        headings,
        content: bodyText.slice(0, 4500),
      });
    }
  }

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(
    OUTPUT_FILE,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        count: entries.length,
        items: entries,
      },
      null,
      2
    )
  );
  console.log(`[search-index] Indexed ${entries.length} documentation pages -> public/search-index.json`);
}

buildIndex();
