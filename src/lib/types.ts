export type Shot = {
  label: string
  caption?: string | null
  src?: string | null
}

export type BundleOption = {
  id: string
  label: string
  quantity: number
  totalCents: number
  perUnitCents: number
  savingsText?: string | null
  mostPopular: boolean
}

export type AddOnOption = {
  id: string
  name: string
  priceCents: number | null
  note?: string | null
  available: boolean
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export type ReviewItem = {
  id: string
  author: string
  rating: number
  body: string
  photo?: string | null
}

export type Comparison = {
  heading?: string | null
  columns: { label: string; highlight: boolean }[]
  rows: { feature: string; cells: { mark: string; text?: string | null }[] }[]
}

export type Benefit = {
  title: string
  text: string
  imageNote?: string | null
  src?: string | null
}

export type ProductView = {
  id: string
  name: string
  slug: string
  summary: string
  basePriceCents: number
  bullets: string[]
  shots: Shot[]
  clipTicker: string[]
  clipHeading: string
  clipAccent: string
  clipBody: string
  clips: { label: string; poster?: string | null; video?: string | null }[]
  howItWorks: { title: string; text: string }[]
  demo: { kicker?: string | null; heading?: string | null; body?: string | null; note?: string | null }
  comparison: Comparison
  benefits: Benefit[]
  guarantee: { kicker?: string | null; heading?: string | null; body?: string | null }
  seoTitle?: string | null
  seoDescription?: string | null
  bundles: BundleOption[]
  addOn: AddOnOption | null
  faqs: FaqItem[]
  reviews: ReviewItem[]
}

export type SettingsView = {
  brandName: string
  supportEmail: string
  announcement: string
  replyTime: string
  priceNote: string
  shippingLabel: string
  shippingCents: number
  taxLabel: string
  taxPercent: number
  deliveryMinDays: number
  deliveryMaxDays: number
  deliveryConfirmed: boolean
  heroEyebrow: string
  heroTitle: string
  heroBody: string
  storyHeading: string
  storyBody: string
  reasons: { title: string; body: string }[]
  expertHeading: string
  expertBody: string
  expertPoints: string[]
}

export type PageView = {
  title: string
  slug: string
  intro?: string | null
  body: string
  seoTitle?: string | null
  seoDescription?: string | null
}

export type CartCatalog = {
  productName: string
  productSlug: string
  bundles: BundleOption[]
  addOn: AddOnOption | null
}
