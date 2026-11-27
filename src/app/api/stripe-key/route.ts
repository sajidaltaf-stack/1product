import { NextResponse } from 'next/server'

import { paymentKeys } from '@/lib/stripe'

export const runtime = 'nodejs'

export async function GET() {
  const { publishable } = await paymentKeys()
  return NextResponse.json({ publishableKey: publishable })
}
