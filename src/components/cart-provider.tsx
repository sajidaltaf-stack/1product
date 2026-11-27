'use client'

import Link from 'next/link'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

import { formatCAD } from '@/lib/format'
import type { Promo, Rates } from '@/lib/pricing'
import type { CartCatalog } from '@/lib/types'
import { CartTotals } from './cart-totals'
import { IconCart } from './icons'

const COOKIE = 'rr_cart'

const emptyRates: Rates = {
  shippingLabel: 'Shipping',
  shippingCents: 0,
  taxLabel: 'Tax',
  taxPercent: 0,
}

type CartValue = {
  bundleId: string | null
  addOn: boolean
  open: boolean
  count: number
  catalog: CartCatalog | null
  rates: Rates
  code: string | null
  promo: Promo | null
  promoError: string
  addBundle: (bundleId: string) => void
  setAddOn: (on: boolean) => void
  applyCode: (code: string) => Promise<boolean>
  clearCode: () => void
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartValue | null>(null)

function readCookie() {
  if (typeof document === 'undefined') return { bundleId: null as string | null, addOn: false, code: null as string | null }
  const match = document.cookie.split('; ').find((row) => row.startsWith(`${COOKIE}=`))
  if (!match) return { bundleId: null, addOn: false, code: null }
  try {
    const parsed = JSON.parse(decodeURIComponent(match.slice(COOKIE.length + 1))) as {
      bundleId?: string
      addOn?: boolean
      code?: string
    }
    return { bundleId: parsed.bundleId || null, addOn: Boolean(parsed.addOn), code: parsed.code || null }
  } catch {
    return { bundleId: null, addOn: false, code: null }
  }
}

function writeCookie(bundleId: string | null, addOn: boolean, code: string | null) {
  const value = encodeURIComponent(JSON.stringify({ bundleId, addOn, code }))
  document.cookie = `${COOKIE}=${value}; Path=/; Max-Age=1209600; SameSite=Lax`
}

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error('Cart is missing')
  return value
}

export function CartProvider({
  catalog,
  rates = emptyRates,
  children,
}: {
  catalog: CartCatalog | null
  rates?: Rates
  children: React.ReactNode
}) {
  const [bundleId, setBundleId] = useState<string | null>(null)
  const [addOn, setAddOnState] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const [promo, setPromo] = useState<Promo | null>(null)
  const [promoError, setPromoError] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const saved = readCookie()
    setBundleId(saved.bundleId)
    setAddOnState(saved.addOn)
    setCode(saved.code)
  }, [])

  useEffect(() => {
    if (!code) {
      setPromo(null)
      return
    }
    let cancel = false
    fetch('/api/promo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
      .then(async (response) => {
        const data = (await response.json()) as { promo?: Promo; error?: string }
        if (cancel) return
        if (!response.ok || !data.promo) {
          setPromo(null)
          setCode(null)
          writeCookie(bundleId, addOn, null)
          return
        }
        setPromo(data.promo)
      })
      .catch(() => {
        if (!cancel) setPromo(null)
      })
    return () => {
      cancel = true
    }
  }, [addOn, bundleId, code])

  const value = useMemo<CartValue>(
    () => ({
      bundleId,
      addOn,
      open,
      count: bundleId ? 1 : 0,
      catalog,
      rates,
      code,
      promo,
      promoError,
      addBundle: (id: string) => {
        setBundleId(id)
        writeCookie(id, addOn, code)
        setOpen(true)
      },
      setAddOn: (on: boolean) => {
        setAddOnState(on)
        writeCookie(bundleId, on, code)
      },
      applyCode: async (raw: string) => {
        setPromoError('')
        const response = await fetch('/api/promo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: raw }),
        })
        const data = (await response.json()) as { promo?: Promo; error?: string }
        if (!response.ok || !data.promo) {
          setPromoError(data.error || 'That code is not active.')
          return false
        }
        setPromo(data.promo)
        setCode(data.promo.code)
        writeCookie(bundleId, addOn, data.promo.code)
        return true
      },
      clearCode: () => {
        setPromo(null)
        setCode(null)
        setPromoError('')
        writeCookie(bundleId, addOn, null)
      },
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
    }),
    [addOn, bundleId, catalog, code, open, promo, promoError, rates],
  )

  const bundle = catalog?.bundles.find((item) => item.id === bundleId) || null
  const addOnItem = catalog?.addOn
  const addOnCents = addOn && addOnItem?.available && addOnItem.priceCents ? addOnItem.priceCents : 0
  const subtotal = (bundle?.totalCents || 0) + addOnCents

  return (
    <CartContext.Provider value={value}>
      {children}
      {open ? (
        <div className="drawer-root">
          <button className="drawer-backdrop" type="button" aria-label="Close cart" onClick={() => setOpen(false)} />
          <aside className="drawer" role="dialog" aria-label="Cart">
            <header className="drawer-head">
              <h2>Cart</h2>
              <button type="button" onClick={() => setOpen(false)}>
                Close
              </button>
            </header>
            {!bundle ? (
              <p className="muted">Your cart is empty.</p>
            ) : (
              <>
                <div className="drawer-line">
                  <div>
                    <strong>{catalog?.productName}</strong>
                    <p>{bundle.label}</p>
                  </div>
                  <span>{formatCAD(bundle.totalCents)}</span>
                </div>
                {addOnItem ? (
                  <div className="drawer-addon">
                    <div>
                      <strong>{addOnItem.name}</strong>
                      <p>
                        {addOnItem.available && addOnItem.priceCents
                          ? formatCAD(addOnItem.priceCents)
                          : addOnItem.note || '[price once sourced]'}
                      </p>
                    </div>
                    {addOnItem.available && addOnItem.priceCents ? (
                      <button type="button" onClick={() => value.setAddOn(!addOn)}>
                        {addOn ? 'Remove' : 'Add'}
                      </button>
                    ) : null}
                  </div>
                ) : null}
                <CartTotals subtotalCents={subtotal} rates={rates} promo={promo} />
                <Link className="button button-block" href="/cart">
                  Redeem code and review
                </Link>
              </>
            )}
          </aside>
        </div>
      ) : null}
    </CartContext.Provider>
  )
}

export function CartButton() {
  const cart = useCart()
  return (
    <button className="cart-button" type="button" onClick={cart.openCart} aria-label="Open cart">
      <IconCart />
      <span>Cart</span>
      {cart.count > 0 ? <em>{cart.count}</em> : null}
    </button>
  )
}
