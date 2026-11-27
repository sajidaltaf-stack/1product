import type { Payload } from 'payload'

import {
  addOnDefaults,
  bundleDefaults,
  faqDefaults,
  pageDefaults,
  productDefaults,
  settingsDefaults,
} from '../content/defaults'

export async function seed(payload: Payload) {
  const users = await payload.find({ collection: 'users', limit: 1, overrideAccess: true })
  if (users.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: {
        email: process.env.SEED_ADMIN_EMAIL || 'admin@roadrest.local',
        password: process.env.SEED_ADMIN_PASSWORD || 'changeme-roadrest',
      },
      overrideAccess: true,
    })
    payload.logger.info('Created the first admin user.')
  }

  const settings = await payload.findGlobal({ slug: 'site-settings', overrideAccess: true })
  if (!settings.brandName) {
    await payload.updateGlobal({
      slug: 'site-settings',
      data: settingsDefaults,
      overrideAccess: true,
    })
  }

  const existing = await payload.find({
    collection: 'products',
    where: { slug: { equals: productDefaults.slug } },
    limit: 1,
    overrideAccess: true,
  })

  if (existing.totalDocs > 0) {
    const current = existing.docs[0]
    const ticker = (current as { clipTicker?: unknown[] }).clipTicker
    if (!ticker?.length) {
      await payload.update({
        collection: 'products',
        id: current.id,
        data: {
          clipTicker: productDefaults.clipTicker,
          clipHeading: productDefaults.clipHeading,
          clipAccent: productDefaults.clipAccent,
          clipBody: productDefaults.clipBody,
        },
        overrideAccess: true,
      })
      payload.logger.info('Added the product clip bar to the existing cushion.')
    }
    return
  }

  const product = await payload.create({
    collection: 'products',
    data: productDefaults,
    overrideAccess: true,
  })

  for (const bundle of bundleDefaults) {
    await payload.create({
      collection: 'bundles',
      data: { ...bundle, product: product.id },
      overrideAccess: true,
    })
  }

  await payload.create({
    collection: 'add-ons',
    data: { ...addOnDefaults, product: product.id },
    overrideAccess: true,
  })

  for (const faq of faqDefaults) {
    await payload.create({
      collection: 'faqs',
      data: { ...faq, product: product.id },
      overrideAccess: true,
    })
  }

  for (const page of pageDefaults) {
    await payload.create({
      collection: 'pages',
      data: page,
      overrideAccess: true,
    })
  }

  payload.logger.info('Seeded the driver seat cushion.')
}
