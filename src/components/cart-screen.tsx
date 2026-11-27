'use client'

import Link from 'next/link'

import { formatCAD } from '@/lib/format'
import { CartTotals } from './cart-totals'
import { useCart } from './cart-provider'
import { RedeemCode } from './redeem-code'

export function CartScreen() {
  const cart = useCart()
  const bundle = cart.catalog?.bundles.find((item) => item.id === cart.bundleId) || null
  const addOn = cart.catalog?.addOn
  const addOnCents = cart.addOn && addOn?.available && addOn.priceCents ? addOn.priceCents : 0
  const subtotal = (bundle?.totalCents || 0) + addOnCents

  if (!bundle) {
    return (
      <div className="checkout-empty">
        <p>Your cart is empty.</p>
        <Link className="button" href={cart.catalog ? `/products/${cart.catalog.productSlug}` : '/products/drivers-seat-cushion'}>
          Shop the cushion
        </Link>
      </div>
    )
  }

  return (
    <div className="cart-layout">
      <div className="drawer-line">
        <div>
          <strong>{cart.catalog?.productName}</strong>
          <p>{bundle.label}</p>
        </div>
        <span>{formatCAD(bundle.totalCents)}</span>
      </div>
      {cart.addOn && addOn?.available && addOn.priceCents ? (
        <div className="drawer-line">
          <strong>{addOn.name}</strong>
          <span>{formatCAD(addOn.priceCents)}</span>
        </div>
      ) : null}
      <RedeemCode />
      <CartTotals subtotalCents={subtotal} rates={cart.rates} promo={cart.promo} />
      <Link className="button button-block" href="/checkout">
        Checkout on this page
      </Link>
    </div>
  )
}
