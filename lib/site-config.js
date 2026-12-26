export const siteConfig = {
  name: 'Vellum Docs',
  productName: 'Vellum',
  version: 'v1.0.0-sample',
  description:
    'A modern developer documentation starter kit and sample UI toolkit reference. All API endpoints and product specs shown here are illustrative examples.',
  url: process.env.NEXT_PUBLIC_SITE_URL || '',
  githubUrl: 'https://github.com/example/vellum-docs',
  isSampleDocumentation: true,
  defaultDocPath: '/docs/getting-started/introduction',
  navLinks: [
    { label: 'Docs', href: '/docs/getting-started/introduction' },
    { label: 'Guides', href: '/docs/guides/basic-usage' },
    { label: 'Components', href: '/docs/components/buttons' },
    { label: 'API Reference', href: '/docs/api-reference/api-overview' },
    { label: 'Resources', href: '/docs/resources/examples' },
  ],
  searchSuggestions: [
    { label: 'Quick Start', query: 'quick start', href: '/docs/getting-started/quick-start' },
    { label: 'Installation', query: 'install', href: '/docs/getting-started/installation' },
    { label: 'Buttons', query: 'button variants', href: '/docs/components/buttons' },
    { label: 'Modal', query: 'modal dialog', href: '/docs/components/modal' },
    { label: 'Authentication', query: 'authentication', href: '/docs/api-reference/authentication' },
    { label: 'Error Handling', query: 'error codes', href: '/docs/api-reference/error-handling' },
  ],
  sectionOrder: [
    'getting-started',
    'guides',
    'components',
    'api-reference',
    'resources',
  ],
  sectionMeta: {
    'getting-started': {
      title: 'Getting Started',
      description: 'Core concepts, prerequisites, installation, and your first project.',
      icon: 'Rocket',
    },
    guides: {
      title: 'Guides',
      description: 'Practical patterns for usage, authentication, theming, and deployment.',
      icon: 'BookOpen',
    },
    components: {
      title: 'Components',
      description: 'Interactive UI component previews, variants, accessibility notes, and props.',
      icon: 'Layers',
    },
    'api-reference': {
      title: 'API Reference',
      description: 'Illustrative REST API examples using placeholder endpoints (api.example.com).',
      icon: 'Code2',
    },
    resources: {
      title: 'Resources',
      description: 'Examples, FAQs, troubleshooting guides, changelog, and contribution notes.',
      icon: 'Library',
    },
  },
};
