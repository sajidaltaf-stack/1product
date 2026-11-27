import { NextResponse } from 'next/server'

import { getCMS } from '@/lib/cms'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: string; email?: string; message?: string } | null
  const name = body?.name?.trim() || ''
  const email = body?.email?.trim().toLowerCase() || ''
  const message = body?.message?.trim() || ''
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5 || message.length > 5000) {
    return NextResponse.json({ error: 'Add a name, a valid email, and a short message.' }, { status: 400 })
  }

  const payload = await getCMS()
  await payload.create({
    collection: 'inquiries',
    data: { name, email, message },
    overrideAccess: true,
  })
  return NextResponse.json({ ok: true })
}
