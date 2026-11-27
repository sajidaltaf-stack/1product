import type { Metadata } from 'next'

import { OnSiteCheckout } from '@/components/embedded-checkout'

export const metadata: Metadata = {
  title: 'Checkout',
  robots: { index: false, follow: false },
}

export default function CheckoutPage() {
  return (
    <div className="wrap page checkout-page">
      <OnSiteCheckout />
    </div>
  )
}
