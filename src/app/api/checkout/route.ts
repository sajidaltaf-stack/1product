import { NextResponse } from 'next/server'

import { getCMS } from '@/lib/cms'
import { quote } from '@/lib/pricing'
import { findPromo } from '@/lib/promo'
import { siteUrl } from '@/lib/site'
import { stripeClient, taxEnabled } from '@/lib/stripe'

export const runtime = 'nodejs'

type Body = { bundleId?: string; addOn?: boolean; code?: string }

export async function POST(request: Request) {
  const stripe = await stripeClient()
  if (!stripe) {
    return NextResponse.json(
      { error: 'Stripe is not configured yet. Add the keys under Admin → Site settings → Stripe.' },
      { status: 503 },
    )
  }

  let body: Body = {}
  try {
    body = (await request.json()) as Body
  } catch {
    body = {}
  }

  const cookie = request.headers.get('cookie') || ''
  const raw = cookie.split('; ').find((row) => row.startsWith('rr_cart='))
  let cookieCart: Body = {}
  if (raw) {
    try {
      cookieCart = JSON.parse(decodeURIComponent(raw.slice('rr_cart='.length))) as Body
    } catch {
      cookieCart = {}
    }
  }

  const bundleId = body.bundleId || cookieCart.bundleId
  const withAddOn = Boolean(body.addOn ?? cookieCart.addOn)
  const code = body.code || cookieCart.code || ''
  if (!bundleId) {
    return NextResponse.json({ error: 'Choose a bundle before checkout.' }, { status: 400 })
  }

  const payload = await getCMS()
  const bundle = await payload.findByID({ collection: 'bundles', id: bundleId, depth: 1, overrideAccess: true })
  if (!bundle) {
    return NextResponse.json({ error: 'That bundle is no longer available.' }, { status: 400 })
  }

  const product = bundle.product && typeof bundle.product === 'object' ? bundle.product : null
  const productName = product?.name || 'Seat cushion'
  const items = [
    {
      name: `${productName} — ${bundle.label}`,
      quantity: 1,
      amountCents: bundle.totalCents,
    },
  ]

  if (withAddOn && product) {
    const addOns = await payload.find({
      collection: 'add-ons',
      where: { product: { equals: product.id } },
      limit: 1,
      overrideAccess: true,
    })
    const addOn = addOns.docs[0]
    if (addOn?.available && typeof addOn.priceCents === 'number') {
      items.push({ name: addOn.name, quantity: 1, amountCents: addOn.priceCents })
    }
  }

  const settings = await payload.findGlobal({ slug: 'site-settings', overrideAccess: true })
  const rates = {
    shippingLabel: settings.shippingLabel || 'Shipping',
    shippingCents: Number(settings.shippingCents ?? 0),
    taxLabel: settings.taxLabel || 'Tax',
    taxPercent: Number(settings.taxPercent ?? 0),
  }
  const promo = code ? await findPromo(code) : null
  const subtotal = items.reduce((sum, item) => sum + item.amountCents, 0)
  const priced = quote(subtotal, rates, promo)
  let remaining = priced.discount
  const charged = items
    .map((item) => {
      const cut = Math.min(item.amountCents, remaining)
      remaining -= cut
      return { ...item, amountCents: item.amountCents - cut }
    })
    .filter((item) => item.amountCents > 0)
  if (priced.tax > 0) {
    charged.push({ name: rates.taxLabel, quantity: 1, amountCents: priced.tax })
  }

  const origin = siteUrl()
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    currency: 'cad',
    customer_creation: 'always',
    shipping_address_collection: { allowed_countries: ['CA'] },
    shipping_options: [
      {
        shipping_rate_data: {
          type: 'fixed_amount',
          fixed_amount: { amount: priced.shipping, currency: 'cad' },
          display_name: priced.shipping === 0 ? 'Free shipping across Canada' : rates.shippingLabel,
        },
      },
    ],
    line_items: charged.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: 'cad',
        unit_amount: item.amountCents,
        product_data: { name: item.name },
      },
    })),
    ui_mode: 'embedded',
    return_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    metadata: {
      items: JSON.stringify(items),
      promo: promo?.code || '',
      shippingCents: String(priced.shipping),
    },
    ...(taxEnabled() && priced.tax === 0 ? { automatic_tax: { enabled: true } } : {}),
  })

  if (!session.client_secret) {
    return NextResponse.json({ error: 'Stripe did not return a checkout form.' }, { status: 502 })
  }
  return NextResponse.json({ clientSecret: session.client_secret })
}
