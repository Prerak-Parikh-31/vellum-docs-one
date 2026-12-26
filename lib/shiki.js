import { createHighlighter } from 'shiki';

const SUPPORTED_LANGS = [
  'javascript',
  'jsx',
  'json',
  'css',
  'html',
  'bash',
  'shell',
  'markdown',
  'mdx',
  'yaml',
  'text',
];

const LANG_ALIASES = {
  js: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  sh: 'bash',
  zsh: 'bash',
  shellscript: 'bash',
  md: 'markdown',
  txt: 'text',
  plaintext: 'text',
  yml: 'yaml',
};

let highlighterPromise = null;

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-light', 'github-dark-dimmed'],
      langs: SUPPORTED_LANGS,
    });
  }
  return highlighterPromise;
}

export function normalizeLanguage(lang = 'text') {
  const clean = String(lang || 'text').toLowerCase().trim();
  const resolved = LANG_ALIASES[clean] || clean;
  return SUPPORTED_LANGS.includes(resolved) ? resolved : 'text';
}

export function getLanguageLabel(lang = 'text') {
  const labels = {
    javascript: 'JavaScript',
    js: 'JavaScript',
    jsx: 'JSX',
    json: 'JSON',
    css: 'CSS',
    html: 'HTML',
    bash: 'Bash',
    sh: 'Bash',
    shell: 'Shell',
    markdown: 'Markdown',
    mdx: 'MDX',
    yaml: 'YAML',
    text: 'Text',
    mermaid: 'Mermaid',
  };
  const key = String(lang || 'text').toLowerCase().trim();
  return labels[key] || key.toUpperCase();
}

export function parseHighlightLines(meta = '') {
  const set = new Set();
  if (!meta) return set;
  const match = String(meta).match(/\{([\d,\s-]+)\}/);
  const spec = match ? match[1] : String(meta).replace(/[^\d,-]/g, '');
  if (!spec) return set;

  for (const part of spec.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.includes('-')) {
      const [startStr, endStr] = trimmed.split('-');
      const start = Number.parseInt(startStr, 10);
      const end = Number.parseInt(endStr, 10);
      if (!Number.isNaN(start) && !Number.isNaN(end)) {
        for (let i = Math.min(start, end); i <= Math.max(start, end); i += 1) {
          set.add(i);
        }
      }
    } else {
      const num = Number.parseInt(trimmed, 10);
      if (!Number.isNaN(num)) set.add(num);
    }
  }
  return set;
}

/**
 * Highlight code with Shiki dual themes (light & dark via CSS variables).
 */
export async function highlightCode(code, lang = 'text', highlightSpec = '') {
  const normalized = normalizeLanguage(lang);
  const highlightedLines = parseHighlightLines(highlightSpec);
  const cleanCode = String(code ?? '').replace(/\n$/, '');

  const highlighter = await getHighlighter();
  const html = highlighter.codeToHtml(cleanCode, {
    lang: normalized,
    themes: {
      light: 'github-light',
      dark: 'github-dark-dimmed',
    },
    defaultColor: false,
    transformers: [
      {
        line(node, lineNumber) {
          node.properties = node.properties || {};
          node.properties['data-line'] = String(lineNumber);
          if (highlightedLines.has(lineNumber)) {
            this.addClassToHast(node, 'line-highlighted');
          }
        },
      },
    ],
  });

  return html;
}
