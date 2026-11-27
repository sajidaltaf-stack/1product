'use client'

import { useState } from 'react'

import { formatCAD } from '@/lib/format'

type Result = {
  orderNumber: string
  status: string
  totalCents: number
  trackingNumber?: string | null
  lineItems: { name: string; quantity: number; amountCents: number }[]
}

export function TrackForm() {
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries())
    setPending(true)
    setError('')
    setResult(null)
    const response = await fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const body = (await response.json()) as { error?: string; order?: Result }
    setPending(false)
    if (!response.ok || !body.order) {
      setError(body.error || 'We could not find that order.')
      return
    }
    setResult(body.order)
  }

  return (
    <>
      <form className="form" onSubmit={onSubmit}>
        <label>
          Order number
          <input name="orderNumber" required placeholder="RR-XXXXXXXX" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="button" type="submit" disabled={pending}>
          {pending ? 'Looking up…' : 'Look up order'}
        </button>
      </form>
      {result ? (
        <div className="order-card">
          <p>
            <strong>{result.orderNumber}</strong> · {result.status}
          </p>
          <ul>
            {result.lineItems.map((item) => (
              <li key={item.name}>
                {item.name} · {formatCAD(item.amountCents)}
              </li>
            ))}
          </ul>
          <p>Total {formatCAD(result.totalCents)} CAD</p>
          <p>{result.trackingNumber ? `Tracking ${result.trackingNumber}` : 'Tracking number will appear here once the order ships.'}</p>
        </div>
      ) : null}
    </>
  )
}
