import { NextResponse } from 'next/server'

import { recordPaidSession } from '@/lib/orders'
import { paymentKeys, stripeClient } from '@/lib/stripe'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const stripe = await stripeClient()
  const { webhook } = await paymentKeys()
  const secret = webhook
  if (!stripe || !secret) {
    return NextResponse.json({ error: 'Stripe webhook is not configured.' }, { status: 503 })
  }

  const signature = request.headers.get('stripe-signature')
  if (!signature) {
    return NextResponse.json({ error: 'Missing Stripe signature.' }, { status: 400 })
  }

  const payload = await request.text()
  let event
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret)
  } catch {
    return NextResponse.json({ error: 'Invalid Stripe signature.' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    await recordPaidSession(event.data.object)
  }

  return NextResponse.json({ received: true })
}
