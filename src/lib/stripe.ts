import Stripe from 'stripe'

import { getCMS } from './cms'

type PaymentKeys = {
  secret: string
  publishable: string
  webhook: string
}

export async function paymentKeys(): Promise<PaymentKeys> {
  const payload = await getCMS()
  const doc = await payload.findGlobal({ slug: 'site-settings', overrideAccess: true })
  const record = doc as {
    stripeSecretKey?: string | null
    stripePublishableKey?: string | null
    stripeWebhookSecret?: string | null
  }
  return {
    secret: record.stripeSecretKey || process.env.STRIPE_SECRET_KEY || '',
    publishable: record.stripePublishableKey || process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
    webhook: record.stripeWebhookSecret || process.env.STRIPE_WEBHOOK_SECRET || '',
  }
}

export async function stripeClient() {
  const { secret } = await paymentKeys()
  if (!secret) return null
  return new Stripe(secret)
}

export function taxEnabled() {
  return process.env.STRIPE_TAX_ENABLED === 'true'
}
