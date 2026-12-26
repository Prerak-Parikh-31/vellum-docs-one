import { getAllDocsFlat } from '@/lib/docs';
import { siteConfig } from '@/lib/site-config';

export default function sitemap() {
  const baseUrl = siteConfig.url || 'http://localhost:3000';
  const docs = getAllDocsFlat();

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...docs.map((doc) => ({
      url: `${baseUrl}${doc.href}`,
      lastModified: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
      changeFrequency: 'weekly',
      priority: doc.section === 'getting-started' ? 0.9 : 0.8,
    })),
  ];
}
