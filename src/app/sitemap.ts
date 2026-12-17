import { MetadataRoute } from 'next';
import { servicesData } from '@/content/servicesData';
import { getPostSlugs } from '@/lib/sanity/client';

// Generated fresh on every `npm run build` and revalidated hourly in production.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://netbots.io';
  const buildDate = process.env.BUILD_DATE || new Date().toISOString().split('T')[0];

  const staticRoutes = [
    // Core pages
    { path: '', priority: 1.0, freq: 'daily' as const },
    { path: '/about', priority: 0.75, freq: 'monthly' as const },
    { path: '/audit', priority: 0.9, freq: 'weekly' as const },
    { path: '/contact', priority: 0.8, freq: 'monthly' as const },
    { path: '/portfolio', priority: 0.8, freq: 'weekly' as const },
    { path: '/careers', priority: 0.65, freq: 'weekly' as const },
    // Services overview
    { path: '/services', priority: 0.9, freq: 'weekly' as const },
    // Products
    { path: '/products', priority: 0.85, freq: 'monthly' as const },
    { path: '/products/hotel-sync', priority: 0.8, freq: 'monthly' as const },
    { path: '/products/synapse-os', priority: 0.8, freq: 'monthly' as const },
    { path: '/products/hotel-sync/privacy', priority: 0.3, freq: 'yearly' as const },
    { path: '/products/hotel-sync/terms', priority: 0.3, freq: 'yearly' as const },
    // Content & Training
    { path: '/blog', priority: 0.9, freq: 'daily' as const },
    { path: '/training', priority: 0.85, freq: 'weekly' as const },
    { path: '/register/the-founder-lab-masterclass', priority: 0.9, freq: 'daily' as const },
    { path: '/faq', priority: 0.65, freq: 'monthly' as const },
    // Legal
    { path: '/privacy', priority: 0.3, freq: 'yearly' as const },
    { path: '/terms', priority: 0.3, freq: 'yearly' as const },
    { path: '/refund', priority: 0.3, freq: 'yearly' as const },
    { path: '/cookies', priority: 0.3, freq: 'yearly' as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map(({ path, priority, freq }) => ({
    url: `${baseUrl}${path}`,
    lastModified: buildDate,
    changeFrequency: freq,
    priority,
  }));

  const serviceEntries: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: buildDate,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPostSlugs();
    blogEntries = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: (post._updatedAt || post.publishedAt || new Date().toISOString()).split('T')[0],
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    }));
  } catch (err) {
    console.error('[Sitemap] Failed to fetch blog post slugs for sitemap:', err);
  }

  return [...staticEntries, ...serviceEntries, ...blogEntries];
}
