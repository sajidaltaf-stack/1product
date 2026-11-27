import { settingsDefaults } from '../content/defaults'
import { getCMS } from './cms'
import type { FaqItem, PageView, ProductView, ReviewItem, SettingsView } from './types'

type MediaFile = { url?: string | null; alt?: string | null } | number | null | undefined

function mediaUrl(file: MediaFile) {
  if (file && typeof file === 'object' && file.url) return file.url
  return null
}

function asRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === 'object') return value as Record<string, unknown>
  return {}
}

export async function getSettings(): Promise<SettingsView> {
  const payload = await getCMS()
  const doc = asRecord(await payload.findGlobal({ slug: 'site-settings' }))
  const reasons = Array.isArray(doc.reasons) ? doc.reasons : settingsDefaults.reasons
  const points = Array.isArray(doc.expertPoints) ? doc.expertPoints : settingsDefaults.expertPoints
  return {
    brandName: String(doc.brandName || settingsDefaults.brandName),
    supportEmail: String(doc.supportEmail || settingsDefaults.supportEmail),
    announcement: String(doc.announcement || settingsDefaults.announcement),
    replyTime: String(doc.replyTime || settingsDefaults.replyTime),
    priceNote: String(doc.priceNote || settingsDefaults.priceNote),
    shippingLabel: String(doc.shippingLabel || settingsDefaults.shippingLabel),
    shippingCents: Number(doc.shippingCents ?? settingsDefaults.shippingCents),
    taxLabel: String(doc.taxLabel || settingsDefaults.taxLabel),
    taxPercent: Number(doc.taxPercent ?? settingsDefaults.taxPercent),
    deliveryMinDays: Number(doc.deliveryMinDays || settingsDefaults.deliveryMinDays),
    deliveryMaxDays: Number(doc.deliveryMaxDays || settingsDefaults.deliveryMaxDays),
    deliveryConfirmed: Boolean(doc.deliveryConfirmed),
    heroEyebrow: String(doc.heroEyebrow || settingsDefaults.heroEyebrow),
    heroTitle: String(doc.heroTitle || settingsDefaults.heroTitle),
    heroBody: String(doc.heroBody || settingsDefaults.heroBody),
    storyHeading: String(doc.storyHeading || settingsDefaults.storyHeading),
    storyBody: String(doc.storyBody || settingsDefaults.storyBody),
    reasons: reasons.map((item) => {
      const row = asRecord(item)
      return { title: String(row.title || ''), body: String(row.body || '') }
    }),
    expertHeading: String(doc.expertHeading || settingsDefaults.expertHeading),
    expertBody: String(doc.expertBody || settingsDefaults.expertBody),
    expertPoints: points.map((item) => String(asRecord(item).text || '')).filter(Boolean),
  }
}

export async function getProduct(slug: string): Promise<ProductView | null> {
  const payload = await getCMS()
  const found = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  })
  const doc = found.docs[0]
  if (!doc) return null

  const [bundles, addOns, faqs, reviews] = await Promise.all([
    payload.find({
      collection: 'bundles',
      where: { product: { equals: doc.id } },
      sort: 'sort',
      limit: 20,
    }),
    payload.find({
      collection: 'add-ons',
      where: { product: { equals: doc.id } },
      limit: 1,
    }),
    payload.find({
      collection: 'faqs',
      where: { product: { equals: doc.id } },
      sort: 'sort',
      limit: 20,
    }),
    payload.find({
      collection: 'reviews',
      where: { product: { equals: doc.id } },
      sort: '-createdAt',
      depth: 1,
      limit: 20,
    }),
  ])

  const addOnDoc = addOns.docs[0]
  const product = doc as unknown as Record<string, unknown>

  return {
    id: String(doc.id),
    name: doc.name,
    slug: doc.slug,
    summary: doc.summary,
    basePriceCents: doc.basePriceCents,
    bullets: (doc.bullets || []).map((item) => item.text),
    shots: (doc.shots || []).map((shot) => ({
      label: shot.label,
      caption: shot.caption,
      src: mediaUrl(shot.image as MediaFile),
    })),
    clipTicker: (doc.clipTicker || []).map((item) => item.text).filter(Boolean),
    clipHeading: doc.clipHeading || '',
    clipAccent: doc.clipAccent || '',
    clipBody: doc.clipBody || '',
    clips: (doc.clips || []).map((clip) => ({
      label: clip.label,
      poster: mediaUrl(clip.poster as MediaFile),
      video: mediaUrl(clip.video as MediaFile),
    })),
    howItWorks: (doc.howItWorks || []).map((item) => ({ title: item.title, text: item.text })),
    demo: {
      kicker: doc.demo?.kicker,
      heading: doc.demo?.heading,
      body: doc.demo?.body,
      note: doc.demo?.note,
    },
    comparison: {
      heading: doc.comparison?.heading,
      columns: (doc.comparison?.columns || []).map((column) => ({
        label: column.label,
        highlight: Boolean(column.highlight),
      })),
      rows: (doc.comparison?.rows || []).map((row) => ({
        feature: row.feature,
        cells: (row.cells || []).map((cell) => ({ mark: cell.mark || 'text', text: cell.text })),
      })),
    },
    benefits: (doc.benefits || []).map((item) => ({
      title: item.title,
      text: item.text,
      imageNote: item.imageNote,
      src: mediaUrl(item.image as MediaFile),
    })),
    guarantee: {
      kicker: doc.guarantee?.kicker,
      heading: doc.guarantee?.heading,
      body: doc.guarantee?.body,
    },
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
    bundles: bundles.docs.map((bundle) => ({
      id: String(bundle.id),
      label: bundle.label,
      quantity: bundle.quantity,
      totalCents: bundle.totalCents,
      perUnitCents: bundle.perUnitCents,
      savingsText: bundle.savingsText,
      mostPopular: Boolean(bundle.mostPopular),
    })),
    addOn: addOnDoc
      ? {
          id: String(addOnDoc.id),
          name: addOnDoc.name,
          priceCents: addOnDoc.priceCents ?? null,
          note: addOnDoc.note,
          available: Boolean(addOnDoc.available) && typeof addOnDoc.priceCents === 'number',
        }
      : null,
    faqs: faqs.docs.map(
      (faq): FaqItem => ({
        id: String(faq.id),
        question: faq.question,
        answer: faq.answer,
      }),
    ),
    reviews: reviews.docs.map((review): ReviewItem => {
      const photo = review.photo
      return {
        id: String(review.id),
        author: review.author,
        rating: review.rating,
        body: review.body,
        photo: photo && typeof photo === 'object' ? photo.url : null,
      }
    }),
  }
}

export async function getPublishedProduct() {
  const payload = await getCMS()
  const found = await payload.find({
    collection: 'products',
    where: { status: { equals: 'published' } },
    sort: 'createdAt',
    limit: 1,
  })
  const slug = found.docs[0]?.slug
  if (!slug) return null
  return getProduct(slug)
}

export async function getPage(slug: string): Promise<PageView | null> {
  const payload = await getCMS()
  const found = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const page = found.docs[0]
  if (!page) return null
  return {
    title: page.title,
    slug: page.slug,
    intro: page.intro,
    body: page.body,
    seoTitle: page.seoTitle,
    seoDescription: page.seoDescription,
  }
}

export async function getAllFaqs(): Promise<FaqItem[]> {
  const payload = await getCMS()
  const found = await payload.find({ collection: 'faqs', sort: 'sort', limit: 50 })
  return found.docs.map((faq) => ({
    id: String(faq.id),
    question: faq.question,
    answer: faq.answer,
  }))
}

export async function listPublicPaths() {
  const payload = await getCMS()
  const [products, pages] = await Promise.all([
    payload.find({ collection: 'products', where: { status: { equals: 'published' } }, limit: 50 }),
    payload.find({ collection: 'pages', where: { status: { equals: 'published' } }, limit: 50 }),
  ])
  return {
    products: products.docs.map((product) => product.slug),
    pages: pages.docs.map((page) => page.slug),
  }
}
