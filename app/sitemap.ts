import type { MetadataRoute } from 'next';
import { brand } from '@/lib/config';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!brand.siteUrl) return [];
  return ['', '/privacy', '/terms'].map(path => ({ url: `${brand.siteUrl}${path}`, changeFrequency: 'monthly', priority: path === '' ? 1 : 0.3 }));
}
