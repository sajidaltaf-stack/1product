import type { Metadata } from 'next'

import { CartScreen } from '@/components/cart-screen'

export const metadata: Metadata = {
  title: 'Cart',
  robots: { index: false, follow: false },
}

export default function CartPage() {
  return (
    <div className="wrap cart-page">
      <p className="kicker">Your bag</p>
      <h1>Cart</h1>
      <CartScreen />
    </div>
  )
}
