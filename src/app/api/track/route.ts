import { NextResponse } from 'next/server'

import { findOrderForCustomer } from '@/lib/orders'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { orderNumber?: string; email?: string } | null
  const orderNumber = body?.orderNumber?.trim() || ''
  const email = body?.email?.trim().toLowerCase() || ''
  if (!orderNumber || !email) {
    return NextResponse.json({ error: 'Enter the order number and email.' }, { status: 400 })
  }

  const order = await findOrderForCustomer(orderNumber, email)
  if (!order) {
    return NextResponse.json(
      { error: 'We could not find an order with that number and email.' },
      { status: 404 },
    )
  }

  return NextResponse.json({
    order: {
      orderNumber: order.orderNumber,
      status: order.status,
      totalCents: order.totalCents,
      trackingNumber: order.trackingNumber || '',
      lineItems: (order.lineItems || []).map((item) => ({
        name: item.name,
        quantity: item.quantity,
        amountCents: item.amountCents,
      })),
    },
  })
}
