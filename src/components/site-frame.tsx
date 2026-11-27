import Link from 'next/link'

import type { CartCatalog, SettingsView } from '@/lib/types'
import { CartButton, CartProvider } from './cart-provider'
import { Logo } from './logo'
import { PaymentMarks } from './payment-marks'

export function SiteFrame({
  settings,
  catalog,
  children,
}: {
  settings: SettingsView
  catalog: CartCatalog | null
  children: React.ReactNode
}) {
  const shopHref = catalog ? `/products/${catalog.productSlug}` : '/products/drivers-seat-cushion'

  return (
      <CartProvider
        catalog={catalog}
        rates={{
          shippingLabel: settings.shippingLabel,
          shippingCents: settings.shippingCents,
          taxLabel: settings.taxLabel,
          taxPercent: settings.taxPercent,
        }}
      >
      <div className="topbar">
        <div className="wrap topbar-inner">
          <p>{settings.announcement}</p>
          <nav>
            <Link href="/pages/faq">Help</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="brand-link" aria-label="RoadRest home">
            <Logo />
          </Link>
          <nav className="nav-main">
            <Link href={shopHref}>Shop</Link>
            <Link href="/pages/fit-guide">Fit guide</Link>
            <Link href="/pages/shipping">Shipping</Link>
            <Link href="/pages/faq">FAQ</Link>
          </nav>
          <CartButton />
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <Logo light />
            <p>A driver seat cushion for long shifts. Free shipping across Canada, duties included.</p>
          </div>
          <div>
            <h2>Shop</h2>
            <Link href={shopHref}>The cushion</Link>
            <Link href="/pages/fit-guide">Fit guide</Link>
            <Link href="/pages/shipping">Shipping & returns</Link>
          </div>
          <div>
            <h2>Support</h2>
            <Link href="/pages/faq">FAQ</Link>
            <Link href="/pages/guarantee">60-day refund</Link>
            <Link href="/track">Track my order</Link>
          </div>
          <div>
            <h2>Get in touch</h2>
            <a href={`mailto:${settings.supportEmail}`}>{settings.supportEmail}</a>
            <p>We reply {settings.replyTime}.</p>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <p>{settings.priceNote}</p>
          <PaymentMarks />
        </div>
      </footer>
    </CartProvider>
  )
}
