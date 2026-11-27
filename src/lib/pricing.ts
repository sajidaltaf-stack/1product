export type Rates = {
  shippingLabel: string
  shippingCents: number
  taxLabel: string
  taxPercent: number
}

export type Promo = {
  code: string
  discountType: 'percent' | 'fixed'
  percent: number
  amountCents: number
}

export type Quote = {
  subtotal: number
  discount: number
  shipping: number
  tax: number
  total: number
}

export function quote(subtotalCents: number, rates: Rates, promo: Promo | null): Quote {
  const subtotal = Math.max(0, Math.round(subtotalCents))
  let discount = 0
  if (promo?.discountType === 'percent') {
    const percent = Math.min(100, Math.max(0, promo.percent))
    discount = Math.round(subtotal * (percent / 100))
  } else if (promo?.discountType === 'fixed') {
    discount = Math.min(subtotal, Math.max(0, Math.round(promo.amountCents)))
  }
  const merchandise = subtotal - discount
  const shipping = Math.max(0, Math.round(rates.shippingCents))
  const tax = Math.round(merchandise * (Math.max(0, rates.taxPercent) / 100))
  return {
    subtotal,
    discount,
    shipping,
    tax,
    total: merchandise + shipping + tax,
  }
}
