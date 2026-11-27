'use client'

import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js'
import { loadStripe, type Stripe } from '@stripe/stripe-js'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'

import { useCart } from '@/components/cart-provider'
import { formatCAD } from '@/lib/format'
import { CartTotals } from './cart-totals'

export function OnSiteCheckout() {
  const cart = useCart()
  const bundle = cart.catalog?.bundles.find((item) => item.id === cart.bundleId) || null
  const addOn = cart.catalog?.addOn
  const addOnCents = cart.addOn && addOn?.available && addOn.priceCents ? addOn.priceCents : 0
  const subtotal = (bundle?.totalCents || 0) + addOnCents
  const [stripePromise, setStripePromise] = useState<Promise<Stripe | null> | null>(null)
  const [stripeReady, setStripeReady] = useState(false)

  useEffect(() => {
    let cancel = false
    fetch('/api/stripe-key')
      .then((response) => response.json())
      .then((data: { publishableKey?: string }) => {
        if (cancel) return
        setStripePromise(data.publishableKey ? loadStripe(data.publishableKey) : null)
        setStripeReady(true)
      })
      .catch(() => {
        if (!cancel) setStripeReady(true)
      })
    return () => {
      cancel = true
    }
  }, [])

  const fetchClientSecret = useCallback(async () => {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bundleId: cart.bundleId, addOn: cart.addOn, code: cart.code }),
    })
    const data = (await response.json()) as { clientSecret?: string; error?: string }
    if (!response.ok || !data.clientSecret) {
      throw new Error(data.error || 'Checkout could not start.')
    }
    return data.clientSecret
  }, [cart.addOn, cart.bundleId, cart.code])

  if (!bundle) {
    return (
      <div className="checkout-empty">
        <h1>Your cart is empty</h1>
        <p>Choose a bundle on the product page, then pay here.</p>
        <Link className="button" href="/products/drivers-seat-cushion">
          Shop the cushion
        </Link>
      </div>
    )
  }

  return (
    <div className="checkout-grid">
      <div>
        <p className="kicker">Secure checkout</p>
        <h1>Pay on this page</h1>
        <p className="lede">The card form stays here. Stripe handles the number, and we never store it.</p>
        {stripePromise ? (
          <div className="checkout-frame">
            <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          </div>
        ) : (
          <p className="form-error">
            {stripeReady
              ? 'Stripe is not configured yet. Add the publishable and secret keys under Admin → Site settings → Stripe.'
              : 'Loading the card form…'}
          </p>
        )}
      </div>
      <aside className="checkout-summary">
        <h2>Your order</h2>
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
        <CartTotals subtotalCents={subtotal} rates={cart.rates} promo={cart.promo} />
        <Link href="/products/drivers-seat-cushion">Edit bundle</Link>
      </aside>
    </div>
  )
}
