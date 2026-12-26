import { highlightCode, getLanguageLabel, normalizeLanguage } from '@/lib/shiki';
import { CodeBlockClient } from './CodeBlockClient';
import { MermaidDiagram } from './MermaidDiagram';

function parseMeta(meta = '') {
  const filenameMatch = meta.match(/(?:filename|title)="([^"]+)"/);
  const highlightMatch = meta.match(/\{([\d,\s-]+)\}/);
  const showLineNumbers = /\b(lineNumbers|showLineNumbers|lines)\b/i.test(meta);

  return {
    filename: filenameMatch ? filenameMatch[1] : '',
    highlightSpec: highlightMatch ? `{${highlightMatch[1]}}` : '',
    showLineNumbers,
  };
}

export async function CodeBlock({
  code = '',
  lang = 'text',
  filename = '',
  highlight = '',
  showLineNumbers = false,
  meta = '',
}) {
  const rawLang = String(lang || 'text').toLowerCase().trim();
  const cleanCode = String(code ?? '').replace(/\n$/, '');

  if (rawLang === 'mermaid') {
    return <MermaidDiagram chart={cleanCode} caption={filename || 'Architecture diagram'} />;
  }

  const parsedMeta = parseMeta(meta);
  const finalFilename = filename || parsedMeta.filename;
  const finalHighlight = highlight || parsedMeta.highlightSpec;
  const finalLineNumbers = showLineNumbers || parsedMeta.showLineNumbers;

  const html = await highlightCode(cleanCode, rawLang, finalHighlight);
  return (
    <CodeBlockClient
      code={cleanCode}
      html={html}
      language={normalizeLanguage(rawLang)}
      label={getLanguageLabel(rawLang)}
      filename={finalFilename}
      showLineNumbers={finalLineNumbers}
    />
  );
}
