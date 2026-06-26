import { MetadataRoute } from 'next';
import { getAllKols } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://kol2koc.vn';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
  ];

  const kolRoutes: MetadataRoute.Sitemap = getAllKols().map((kol) => ({
    url: `${baseUrl}/kol/${kol.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...kolRoutes];
}
