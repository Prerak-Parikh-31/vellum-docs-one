import Link from 'next/link';
import { Link2 } from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { MermaidDiagram } from './MermaidDiagram';
import { Callout } from './Callout';
import { Tabs, Tab } from './Tabs';
import { Steps, Step } from './Steps';
import { PropsTable } from './PropsTable';
import { CardGrid, DocCard } from './CardGrid';
import { ComponentPreview } from './ComponentPreview';

function HeadingWithAnchor({ as: Tag, id, children, ...props }) {
  return (
    <Tag id={id} {...props}>
      {children}
      {id && (
        <a
          href={`#${id}`}
          aria-label={`Link to section ${typeof children === 'string' ? children : id}`}
          className="heading-anchor"
        >
          <Link2 className="h-4 w-4" />
        </a>
      )}
    </Tag>
  );
}

function MdxPre({ children }) {
  if (!children || !children.props) {
    return <pre>{children}</pre>;
  }

  const codeProps = children.props;
  const className = codeProps.className || '';
  const langMatch = className.match(/language-([a-zA-Z0-9_-]+)/);
  const lang = langMatch ? langMatch[1] : 'text';
  const meta = codeProps['data-meta'] || codeProps.metastring || '';
  const rawCode =
    typeof codeProps.children === 'string'
      ? codeProps.children
      : Array.isArray(codeProps.children)
        ? codeProps.children.join('')
        : '';

  return <CodeBlock code={rawCode} lang={lang} meta={meta} />;
}

function MdxTable({ children, ...props }) {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[var(--border)]">
      <div className="subtle-scroll overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left text-sm" {...props}>
          {children}
        </table>
      </div>
    </div>
  );
}

function MdxThead({ children, ...props }) {
  return (
    <thead
      className="bg-[var(--bg-subtle)] text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]"
      {...props}
    >
      {children}
    </thead>
  );
}

function MdxTh({ children, ...props }) {
  return (
    <th className="border-b border-[var(--border)] px-4 py-3 font-semibold" {...props}>
      {children}
    </th>
  );
}

function MdxTd({ children, ...props }) {
  return (
    <td
      className="border-b border-[var(--border)] px-4 py-3 text-[13.5px] leading-relaxed text-[var(--fg-secondary)] last:border-b-0"
      {...props}
    >
      {children}
    </td>
  );
}

function MdxLink({ href = '', children, ...props }) {
  const isExternal = /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

export function getMdxComponents() {
  return {
    h2: (props) => <HeadingWithAnchor as="h2" {...props} />,
    h3: (props) => <HeadingWithAnchor as="h3" {...props} />,
    pre: MdxPre,
    table: MdxTable,
    thead: MdxThead,
    th: MdxTh,
    td: MdxTd,
    a: MdxLink,
    Callout,
    CodeBlock,
    MermaidDiagram,
    Tabs,
    Tab,
    Steps,
    Step,
    PropsTable,
    CardGrid,
    DocCard,
    ComponentPreview,
  };
}
