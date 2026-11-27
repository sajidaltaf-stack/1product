import { NextResponse } from 'next/server'

import { findPromo } from '@/lib/promo'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let code = ''
  try {
    const body = (await request.json()) as { code?: string }
    code = body.code || ''
  } catch {
    code = ''
  }
  const promo = await findPromo(code)
  if (!promo) {
    return NextResponse.json({ error: 'That code is not active.' }, { status: 400 })
  }
  return NextResponse.json({ promo })
}
