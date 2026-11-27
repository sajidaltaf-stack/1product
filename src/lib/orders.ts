import type Stripe from 'stripe'

import { getCMS } from './cms'
import { stripeClient } from './stripe'

type Item = { name: string; quantity: number; amountCents: number }

function addressText(session: Stripe.Checkout.Session) {
  const address = session.collected_information?.shipping_details?.address || session.customer_details?.address
  if (!address) return ''
  return [address.line1, address.line2, address.city, address.state, address.postal_code, address.country]
    .filter(Boolean)
    .join(', ')
}

export async function recordPaidSession(session: Stripe.Checkout.Session) {
  if (session.payment_status !== 'paid' && session.status !== 'complete') return null
  const payload = await getCMS()
  const existing = await payload.find({
    collection: 'orders',
    where: { stripeSessionId: { equals: session.id } },
    limit: 1,
    overrideAccess: true,
  })
  if (existing.docs[0]) return existing.docs[0]

  let items: Item[] = []
  try {
    items = JSON.parse(session.metadata?.items || '[]') as Item[]
  } catch {
    items = []
  }

  const totalCents = session.amount_total ?? items.reduce((sum, item) => sum + item.amountCents, 0)
  const orderNumber = `RR-${session.id.slice(-8).toUpperCase()}`

  return payload.create({
    collection: 'orders',
    data: {
      orderNumber,
      stripeSessionId: session.id,
      email: (session.customer_details?.email || session.customer_email || 'unknown@example.com').toLowerCase(),
      status: 'paid',
      currency: session.currency || 'cad',
      totalCents,
      shippingCents: session.shipping_cost?.amount_total ?? Number(session.metadata?.shippingCents || 0),
      lineItems: items,
      shippingAddress: addressText(session),
    },
    overrideAccess: true,
  })
}

export async function fulfillFromSessionId(sessionId: string) {
  const stripe = await stripeClient()
  if (!stripe) return null
  const session = await stripe.checkout.sessions.retrieve(sessionId)
  return recordPaidSession(session)
}

export async function findOrderForCustomer(orderNumber: string, email: string) {
  const payload = await getCMS()
  const found = await payload.find({
    collection: 'orders',
    where: {
      and: [
        { orderNumber: { equals: orderNumber.trim().toUpperCase() } },
        { email: { equals: email.trim().toLowerCase() } },
      ],
    },
    limit: 1,
    overrideAccess: true,
  })
  return found.docs[0] || null
}
