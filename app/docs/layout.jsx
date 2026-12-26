import { getDocsNavigation } from '@/lib/docs';
import { DocsShell } from '@/components/DocsShell';

export default function DocsLayout({ children }) {
  const sections = getDocsNavigation();
  // Strip server-only filePath before passing across the RSC boundary
  const clientSections = sections.map((section) => ({
    ...section,
    pages: section.pages.map(({ filePath, ...rest }) => rest),
  }));

  return <DocsShell sections={clientSections}>{children}</DocsShell>;
}
