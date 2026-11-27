import type { MetadataRoute } from 'next'

import { listPublicPaths } from '@/lib/queries'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, pages } = await listPublicPaths()
  const root = siteUrl()
  const now = new Date()
  return [
    { url: root, lastModified: now },
    ...products.map((slug) => ({ url: `${root}/products/${slug}`, lastModified: now })),
    ...pages.map((slug) => ({ url: `${root}/pages/${slug}`, lastModified: now })),
    { url: `${root}/contact`, lastModified: now },
    { url: `${root}/track`, lastModified: now },
  ]
}
