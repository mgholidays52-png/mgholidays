import { packages } from '@/data/packages';
import { blogPosts } from '@/data/blog';
import { siteConfig } from '@/config/site';

export default function sitemap() {
  const base = siteConfig.url;
  const staticRoutes = ['', '/about', '/contact', '/domestic-packages', '/international-packages', '/honeymoon', '/blog'];
  return [
    ...staticRoutes.map((r) => ({ url: `${base}${r}`, changeFrequency: 'weekly', priority: r === '' ? 1 : 0.8 })),
    ...packages.map((p) => ({ url: `${base}/packages/${p.slug}`, changeFrequency: 'monthly', priority: 0.7 })),
    ...blogPosts.map((p) => ({ url: `${base}/blog/${p.slug}`, changeFrequency: 'monthly', priority: 0.6 })),
  ];
}
