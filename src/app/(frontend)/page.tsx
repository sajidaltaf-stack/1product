import Link from 'next/link'

import { JsonLd } from '@/components/json-ld'
import { IconCheck, IconCutout, IconLayers, IconRefresh, IconShield, IconTruck } from '@/components/icons'
import { formatCAD } from '@/lib/format'
import { placeholderForShot } from '@/lib/placeholders'
import { getPublishedProduct, getSettings } from '@/lib/queries'
import { siteUrl } from '@/lib/site'

const reasonIcons = [IconTruck, IconLayers, IconShield]
const cardImages = ['/images/cushion-hero.jpg', '/images/cushion-cab.jpg', '/images/cushion-office.jpg']

export default async function HomePage() {
  const [settings, product] = await Promise.all([getSettings(), getPublishedProduct()])
  const popular = product?.bundles.find((bundle) => bundle.mostPopular) || product?.bundles[0]
  const heroShot = product?.shots.find((shot) => /cab|truck|video/i.test(shot.label)) || product?.shots[1] || product?.shots[0]
  const shopHref = product ? `/products/${product.slug}` : '/products/drivers-seat-cushion'

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: settings.brandName,
          url: siteUrl(),
          email: settings.supportEmail,
        }}
      />
      <section className="hero">
        <div className="wrap">
        <div className="hero-grid">
          <div className="hero-visual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroShot?.src || placeholderForShot(heroShot?.label || 'cab')}
              alt={heroShot?.caption || product?.name || 'Seat cushion'}
            />
            {popular ? (
              <aside className="float-card">
                {popular.mostPopular ? <em>Most popular</em> : null}
                <strong>{popular.label}</strong>
                <p>{popular.savingsText || `${formatCAD(popular.perUnitCents)} each`}</p>
                <div className="float-card-row">
                  <span>{formatCAD(popular.totalCents)}</span>
                  <Link href={shopHref}>Shop</Link>
                </div>
              </aside>
            ) : null}
          </div>
          <div className="hero-copy">
            <p className="kicker">{settings.heroEyebrow}</p>
            <h1>{settings.heroTitle}</h1>
            <p className="lede">{settings.heroBody}</p>
            <div className="hero-actions">
              <Link className="button" href={shopHref}>
                Shop the cushion
              </Link>
              <Link className="button button-ghost" href={`${shopHref}#how`}>
                How it works
              </Link>
            </div>
            <ul className="hero-facts">
              <li>
                <strong>Free shipping</strong>
                <span>Across Canada</span>
              </li>
              <li>
                <strong>Duties included</strong>
                <span>No surprise fees</span>
              </li>
              <li>
                <strong>60-day refund</strong>
                <span>No restocking fee</span>
              </li>
            </ul>
          </div>
        </div>
        </div>
      </section>

      <div className="wrap">
      <section className="section">
        <div className="section-head center">
          <h2>{settings.storyHeading}</h2>
          <p>{settings.storyBody}</p>
        </div>
        <div className="feature-grid">
          {settings.reasons.map((reason, index) => {
            const Icon = reasonIcons[index] || IconCutout
            return (
              <article key={reason.title} className="feature-card">
                <span className="step-icon">
                  <Icon />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </article>
            )
          })}
        </div>
      </section>

      {product && product.bundles.length > 0 ? (
        <section className="section">
          <div className="section-head center">
            <p className="kicker">The cushion</p>
            <h2>Pick a pack</h2>
          </div>
          <div className="menu-grid">
            {product.bundles.map((bundle, index) => (
              <article key={bundle.id} className="menu-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cardImages[index] || cardImages[0]} alt="" />
                <div className="menu-body">
                  <div>
                    {bundle.mostPopular ? <em>Most popular</em> : null}
                    <h3>{bundle.label}</h3>
                    <p>{bundle.savingsText || `${formatCAD(bundle.perUnitCents)} each`}</p>
                  </div>
                  <div className="menu-buy">
                    <strong>{formatCAD(bundle.totalCents)}</strong>
                    <Link className="button" href={shopHref}>
                      Shop
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section split">
        <div className="split-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/cushion-cutout.jpg" alt="Tailbone cut-out in the seat cushion" />
        </div>
        <div>
          <p className="kicker">Honest about the claim</p>
          <h2>{settings.expertHeading}</h2>
          <p className="lede">{settings.expertBody}</p>
          <ul className="check-list">
            {settings.expertPoints.map((point) => (
              <li key={point}>
                <IconCheck />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link className="button" href={shopHref}>
            Shop now
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head center">
          <p className="kicker">The promise</p>
          <h2>What you can count on</h2>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="step-icon">
              <IconTruck />
            </span>
            <h3>Free shipping</h3>
            <p>Ground shipping is free on every order in Canada.</p>
          </article>
          <article className="feature-card">
            <span className="step-icon">
              <IconRefresh />
            </span>
            <h3>60-day refund</h3>
            <p>If it does not help, email us for a full refund. No restocking fee.</p>
          </article>
          <article className="feature-card">
            <span className="step-icon">
              <IconShield />
            </span>
            <h3>Pay on this site</h3>
            <p>
              Stripe takes the card. We reply {settings.replyTime} at {settings.supportEmail}.
            </p>
          </article>
        </div>
      </section>

      {popular ? (
        <section className="offer">
          <div>
            <p className="kicker">Cab + home</p>
            <h2>{popular.label}</h2>
            <p>
              {popular.savingsText
                ? `${popular.savingsText}. One for the driver seat, one for the chair at home.`
                : 'One for the driver seat, one for the chair at home.'}
            </p>
            <p className="offer-price">{formatCAD(popular.totalCents)}</p>
            <Link className="button" href={shopHref}>
              Shop the {popular.quantity}-pack
            </Link>
          </div>
          <div className="offer-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/benefit-desk.jpg" alt="Cushion on an office chair" />
          </div>
        </section>
      ) : null}
      </div>
    </>
  )
}
