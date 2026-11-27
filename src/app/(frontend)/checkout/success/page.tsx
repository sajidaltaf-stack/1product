import Link from 'next/link'

import { formatCAD } from '@/lib/format'
import { fulfillFromSessionId } from '@/lib/orders'

export const metadata = {
  title: 'Order confirmed',
  robots: { index: false, follow: false },
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id: sessionId } = await searchParams
  const order = sessionId ? await fulfillFromSessionId(sessionId) : null

  return (
    <article className="wrap page">
      <h1>Order confirmed</h1>
      {order ? (
        <>
          <p>
            Thanks. Your order number is <strong>{order.orderNumber}</strong>. A receipt is on its way to {order.email}.
          </p>
          <ul>
            {(order.lineItems || []).map((item) => (
              <li key={item.name}>
                {item.name} · {formatCAD(item.amountCents || 0)}
              </li>
            ))}
          </ul>
          <p>Total {formatCAD(order.totalCents)} CAD. Shipping is free and duties are included.</p>
          <p>Delivered in [8–14] business days to most of Canada. Tracking will show on the order once it ships.</p>
          <p>
            <Link href={`/track`}>Track this order</Link>
          </p>
        </>
      ) : (
        <p>We could not confirm this payment yet. If you were charged, the order will appear in the admin after Stripe sends the receipt event.</p>
      )}
      <p>
        <Link href="/">Back to the store</Link>
      </p>
    </article>
  )
}
