import type { Metadata } from 'next'

import { TrackForm } from '@/components/track-form'

export const metadata: Metadata = {
  title: 'Track my order',
  description: 'Look up an order with the order number and the email used at checkout.',
  alternates: { canonical: '/track' },
}

export default function TrackPage() {
  return (
    <article className="wrap page">
      <h1>Track my order</h1>
      <p>Use the order number from your receipt and the email you checked out with.</p>
      <TrackForm />
    </article>
  )
}
