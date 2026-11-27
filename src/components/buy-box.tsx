'use client'

import { useEffect, useState } from 'react'

import { useCart } from '@/components/cart-provider'
import { formatCAD } from '@/lib/format'
import type { AddOnOption, BundleOption } from '@/lib/types'
import { IconCheck, IconLock, IconRefresh, IconShield, IconTruck } from './icons'

export function BuyBox({
  name,
  summary,
  bullets,
  bundles,
  addOn,
  reviewCount,
  averageRating,
  deliveryLabel,
  deliveryNote,
}: {
  name: string
  summary: string
  bullets: string[]
  bundles: BundleOption[]
  addOn: AddOnOption | null
  reviewCount: number
  averageRating: number | null
  deliveryLabel: string
  deliveryNote: string
}) {
  const popular = bundles.find((bundle) => bundle.mostPopular) || bundles[0]
  const [bundleId, setBundleId] = useState(popular?.id || '')
  const [showSticky, setShowSticky] = useState(false)
  const cart = useCart()
  const selected = bundles.find((bundle) => bundle.id === bundleId) || popular

  useEffect(() => {
    const target = document.getElementById('add-to-cart')
    if (!target) return
    const observer = new IntersectionObserver(([entry]) => {
      const scrolledPast = entry.boundingClientRect.top < 0
      setShowSticky(!entry.isIntersecting && scrolledPast)
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  function add() {
    if (!selected) return
    cart.addBundle(selected.id)
  }

  return (
    <div className="buy">
      {reviewCount > 0 && averageRating ? (
        <p className="rating">
          {averageRating.toFixed(1)} · {reviewCount} review{reviewCount === 1 ? '' : 's'}
        </p>
      ) : null}
      <h1>{name}</h1>
      <p className="lede">{summary}</p>
      <ul className="bullets">
        {bullets.map((bullet) => (
          <li key={bullet}>
            <IconCheck />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <div className="bundles" role="radiogroup" aria-label="Choose a bundle">
        {bundles.map((bundle) => (
          <label key={bundle.id} className={bundle.id === selected?.id ? 'bundle is-selected' : 'bundle'}>
            <input
              type="radio"
              name="bundle"
              checked={bundle.id === selected?.id}
              onChange={() => setBundleId(bundle.id)}
            />
            <span className="bundle-copy">
              {bundle.mostPopular ? <em>Most popular</em> : null}
              <strong>{bundle.label}</strong>
              {bundle.savingsText ? <small>{bundle.savingsText}</small> : <small>{formatCAD(bundle.perUnitCents)} each</small>}
            </span>
            <span className="bundle-price">{formatCAD(bundle.totalCents)}</span>
          </label>
        ))}
      </div>
      {addOn ? (
        <p className="addon-note">
          {addOn.name}
          {addOn.available && addOn.priceCents ? ` · ${formatCAD(addOn.priceCents)}` : ` · ${addOn.note || '[price once sourced]'}`}
        </p>
      ) : null}
      <button id="add-to-cart" className="button button-block" type="button" onClick={add} disabled={!selected}>
        {selected ? `Add to cart — ${formatCAD(selected.totalCents)}` : 'Add to cart'}
      </button>
      <ul className="trust">
        <li>
          <IconTruck /> Free shipping
        </li>
        <li>
          <IconShield /> Duties included
        </li>
        <li>
          <IconRefresh /> 60-day refund
        </li>
        <li>
          <IconLock /> Pay on this page
        </li>
      </ul>
      <p className="pay-row">Visa · Mastercard · Amex · Apple Pay · Google Pay via Stripe</p>
      <p className="delivery">
        Order today, delivered <strong>{deliveryLabel}</strong> to most of Canada.
      </p>
      {deliveryNote ? <p className="fine">{deliveryNote}</p> : null}
      {showSticky && selected ? (
        <div className="sticky-cart">
          <span>{formatCAD(selected.totalCents)}</span>
          <button type="button" onClick={add}>
            Add to cart
          </button>
        </div>
      ) : null}
    </div>
  )
}

export function FinalAdd({ bundle }: { bundle: BundleOption | undefined }) {
  const cart = useCart()
  if (!bundle) return null
  return (
    <button className="button" type="button" onClick={() => cart.addBundle(bundle.id)}>
      {`Get the ${bundle.quantity}-pack — ${formatCAD(bundle.totalCents)}`}
    </button>
  )
}
