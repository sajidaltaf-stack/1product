import { getCMS } from './cms'
import type { Promo } from './pricing'

export async function findPromo(raw: string): Promise<Promo | null> {
  const code = raw.trim().toUpperCase()
  if (!code) return null
  const payload = await getCMS()
  const found = await payload.find({
    collection: 'promo-codes',
    where: {
      and: [{ code: { equals: code } }, { active: { equals: true } }],
    },
    limit: 1,
    overrideAccess: true,
  })
  const doc = found.docs[0]
  if (!doc) return null
  return {
    code: doc.code,
    discountType: doc.discountType === 'fixed' ? 'fixed' : 'percent',
    percent: Number(doc.percent || 0),
    amountCents: Number(doc.amountCents || 0),
  }
}
