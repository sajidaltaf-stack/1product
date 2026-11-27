'use client'

import { useState } from 'react'

import { useCart } from './cart-provider'

export function RedeemCode() {
  const cart = useCart()
  const [draft, setDraft] = useState(cart.code || '')
  const [pending, setPending] = useState(false)

  async function apply(event: React.FormEvent) {
    event.preventDefault()
    setPending(true)
    await cart.applyCode(draft)
    setPending(false)
  }

  return (
    <form className="code-form" onSubmit={apply}>
      <label htmlFor="redeem-code">Redeem code</label>
      <div className="code-row">
        <input
          id="redeem-code"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Enter a code"
          autoComplete="off"
        />
        <button className="button" type="submit" disabled={pending || !draft.trim()}>
          {pending ? 'Checking' : 'Apply'}
        </button>
      </div>
      {cart.promoError ? <p className="form-error">{cart.promoError}</p> : null}
      {cart.promo ? (
        <p className="code-applied">
          {cart.promo.code} is applied.{' '}
          <button type="button" onClick={cart.clearCode}>
            Remove
          </button>
        </p>
      ) : null}
    </form>
  )
}
