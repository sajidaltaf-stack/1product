import { formatCAD } from '@/lib/format'
import { quote, type Promo, type Rates } from '@/lib/pricing'

export function CartTotals({
  subtotalCents,
  rates,
  promo,
}: {
  subtotalCents: number
  rates: Rates
  promo: Promo | null
}) {
  const priced = quote(subtotalCents, rates, promo)
  return (
    <div className="totals">
      <div>
        <span>Subtotal</span>
        <span>{formatCAD(priced.subtotal)}</span>
      </div>
      {priced.discount > 0 && promo ? (
        <div>
          <span>Code {promo.code}</span>
          <span>−{formatCAD(priced.discount)}</span>
        </div>
      ) : null}
      <div>
        <span>{rates.shippingLabel}</span>
        <span>{priced.shipping === 0 ? `Free · ${formatCAD(0)}` : formatCAD(priced.shipping)}</span>
      </div>
      <div>
        <span>{rates.taxLabel}</span>
        <span>{formatCAD(priced.tax)}</span>
      </div>
      <div className="drawer-total">
        <span>Total</span>
        <strong>{formatCAD(priced.total)}</strong>
      </div>
    </div>
  )
}
