import { MetadataRoute } from 'next';
import { SITE_URL, NON_PRODUCTION } from '@/lib/siteMetadata';
import { applicationPages, applicationPath } from '@/lib/applicationPages';

export default function sitemap(): MetadataRoute.Sitemap {
  if (NON_PRODUCTION) return [];
  return [
    {
      url: SITE_URL,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    ...applicationPages.map(({ slug }) => ({ url: `${SITE_URL}${applicationPath(slug)}` })),
  ];
}
