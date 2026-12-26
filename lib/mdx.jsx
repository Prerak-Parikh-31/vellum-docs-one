import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { getMdxComponents } from '@/components/mdx/MdxComponents';

/**
 * Remark plugin that preserves fenced code block meta strings (e.g. filename="...", {1,3-4}, lineNumbers)
 * on the rendered <code> element as data-meta.
 */
function remarkCodeMeta() {
  return (tree) => {
    const visit = (node) => {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'code' && node.meta) {
        node.data = node.data || {};
        node.data.hProperties = node.data.hProperties || {};
        node.data.hProperties['data-meta'] = node.meta;
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) visit(child);
      }
    };
    visit(tree);
  };
}

/**
 * Compile and evaluate MDX source string on the server with custom documentation components.
 */
export async function renderMdx(source) {
  const { default: MDXContent } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkCodeMeta],
    rehypePlugins: [rehypeSlug],
    development: false,
  });

  const components = getMdxComponents();
  return <MDXContent components={components} />;
}
