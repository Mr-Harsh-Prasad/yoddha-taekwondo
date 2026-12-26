import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';

const baseUrl = (
  process.env.APP_URL ||
  SITE_CONFIG.siteUrl ||
  'https://yoddha-taekwondo-academy.example'
).replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      lastModified: SITE_CONFIG.seoLastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/taekwondo`,
      lastModified: SITE_CONFIG.seoLastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/booking`,
      lastModified: SITE_CONFIG.seoLastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}




