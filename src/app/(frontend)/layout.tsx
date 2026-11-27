import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'

import { SiteFrame } from '@/components/site-frame'
import { getPublishedProduct, getSettings } from '@/lib/queries'
import { siteUrl } from '@/lib/site'
import type { CartCatalog } from '@/lib/types'

import './styles.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: `${settings.brandName} driver's seat cushion`,
      template: `%s · ${settings.brandName}`,
    },
    description: settings.heroBody,
    openGraph: {
      title: settings.heroTitle,
      description: settings.heroBody,
      type: 'website',
    },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [settings, product] = await Promise.all([getSettings(), getPublishedProduct()])
  const catalog: CartCatalog | null = product
    ? {
        productName: product.name,
        productSlug: product.slug,
        bundles: product.bundles,
        addOn: product.addOn,
      }
    : null

  return (
    <html lang="en">
      <body className={poppins.variable}>
        <SiteFrame settings={settings} catalog={catalog}>
          {children}
        </SiteFrame>
      </body>
    </html>
  )
}
