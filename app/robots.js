import { siteConfig } from '@/lib/site-config';

export default function robots() {
  const baseUrl = siteConfig.url || 'http://localhost:3000';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
