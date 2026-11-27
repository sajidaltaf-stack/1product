import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { BuyBox, FinalAdd } from '@/components/buy-box'
import { Gallery } from '@/components/gallery'
import { IconBalance, IconCheck, IconCross, IconCutout, IconLayers } from '@/components/icons'
import { JsonLd } from '@/components/json-ld'
import { deliveryRange } from '@/lib/delivery'
import { paragraphs } from '@/lib/format'
import { demoStill, placeholderForBenefit } from '@/lib/placeholders'
import { getProduct, getSettings } from '@/lib/queries'
import { siteUrl } from '@/lib/site'

type Args = { params: Promise<{ slug: string }> }

const sampleReviews = [
  {
    id: 'sample-1',
    author: 'Marcus L.',
    rating: 5,
    body: 'I drive ten-hour days. The cut-out takes the pressure off my tailbone, and the cushion stays put on the seat.',
  },
  {
    id: 'sample-2',
    author: 'Priya S.',
    rating: 5,
    body: 'Firm in the right way. It still supports me at the end of a shift, and the cover zips off for a wash.',
  },
  {
    id: 'sample-3',
    author: 'Evan K.',
    rating: 4,
    body: 'One stays in the cab and one is on my desk chair. Both feel the same: supportive, not squishy.',
  },
]

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) return { title: 'Product' }
  const title = product.seoTitle || product.name
  const description = product.seoDescription || product.summary
  return {
    title,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title, description, url: `/products/${product.slug}`, type: 'website' },
  }
}

export default async function ProductPage({ params }: Args) {
  const { slug } = await params
  const [product, settings] = await Promise.all([getProduct(slug), getSettings()])
  if (!product) notFound()

  const popular = product.bundles.find((bundle) => bundle.mostPopular) || product.bundles[0]
  const range = deliveryRange(settings.deliveryMinDays, settings.deliveryMaxDays)
  const deliveryNote = settings.deliveryConfirmed
    ? ''
    : `Current promise: [${settings.deliveryMinDays}–${settings.deliveryMaxDays}] business days. Update this once real delivery times are measured.`
  const rating =
    product.reviews.length > 0
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
      : null
  const url = `${siteUrl()}/products/${product.slug}`
  const ticker = product.clipTicker.length
    ? product.clipTicker
    : ['Tailbone cut-out', 'Washable cover', 'Non-slip base', 'Dense foam', 'Cab, car, or desk']
  const clips = product.clips.length
    ? product.clips
    : [
        { label: 'In the cab', poster: '/images/cushion-cab.jpg', video: null },
        { label: 'The cushion', poster: '/images/cushion-hero.jpg', video: null },
        { label: 'The cut-out', poster: '/images/cushion-cutout.jpg', video: null },
        { label: 'At a desk', poster: '/images/cushion-office.jpg', video: null },
        { label: 'The foam', poster: '/images/foam-demo.jpg', video: null },
      ]

  return (
    <div className="wrap">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.summary,
          brand: { '@type': 'Brand', name: settings.brandName },
          url,
          ...(rating
            ? {
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: rating.toFixed(1),
                  reviewCount: product.reviews.length,
                },
              }
            : {}),
          offers: product.bundles.map((bundle) => ({
            '@type': 'Offer',
            name: bundle.label,
            priceCurrency: 'CAD',
            price: (bundle.totalCents / 100).toFixed(2),
            availability: 'https://schema.org/InStock',
            url,
          })),
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: product.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }}
      />
      <div className="product-grid">
        <Gallery shots={product.shots} />
        <BuyBox
          name={product.name}
          summary={product.summary}
          bullets={product.bullets}
          bundles={product.bundles}
          addOn={product.addOn}
          reviewCount={product.reviews.length}
          averageRating={rating}
          deliveryLabel={range}
          deliveryNote={deliveryNote}
        />
      </div>

      <section className="clip-band">
        <div className="feature-ticker" aria-label="Cushion features">
          <div className="feature-track">
            {[0, 1].map((copy) => (
              <div className="feature-set" key={copy} aria-hidden={copy === 1}>
                {Array.from({ length: 3 }, (_, loop) =>
                  ticker.map((item) => <span key={`${copy}-${loop}-${item}`}>{item}</span>),
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="clip-intro">
          <h2>
            {product.clipHeading || 'A cushion that still supports you'} <em>{product.clipAccent || 'at hour nine'}</em>
          </h2>
          <p>{product.clipBody || 'Made for long sits, from the driver seat to a chair at home.'}</p>
        </div>
        <div className="clip-row">
          {clips.map((clip) =>
            clip.video ? (
              <div key={clip.label} className="clip-card">
                <video src={clip.video} poster={clip.poster || undefined} controls playsInline preload="metadata" />
                <span className="clip-label">{clip.label}</span>
              </div>
            ) : (
              <a key={clip.label} className="clip-card" href="#photos">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={clip.poster || '/images/cushion-hero.jpg'} alt="" />
                <span className="clip-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 7.5v9l8-4.5-8-4.5z" fill="currentColor" />
                  </svg>
                </span>
                <span className="clip-label">{clip.label}</span>
              </a>
            ),
          )}
        </div>
      </section>

      <section className="section" id="how">
        <div className="section-head center">
          <p className="kicker">Three moves</p>
          <h2>How it works</h2>
        </div>
        <div className="steps">
          {product.howItWorks.map((step, index) => {
            const Icon = [IconCutout, IconBalance, IconLayers][index] || IconCutout
            return (
              <article key={step.title} className="step">
                <span className="step-icon">
                  <Icon />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section split">
        <div className="demo-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={demoStill} alt="Dense foam springs back while cheap foam stays flat" />
          <span>{product.demo.kicker || 'DEMO'}</span>
        </div>
        <div>
          <p className="kicker">The foam</p>
          <h2>{product.demo.heading}</h2>
          <p className="lede">{product.demo.body}</p>
          {product.demo.note ? <p className="fine">{product.demo.note}</p> : null}
        </div>
      </section>

      <section className="section">
        <div className="section-head center">
          <h2>{product.comparison.heading || 'How it compares'}</h2>
        </div>
        <div className="compare">
          <table>
            <thead>
              <tr>
                <th />
                {product.comparison.columns.map((column) => (
                  <th key={column.label} className={column.highlight ? 'ours' : ''}>
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {product.comparison.rows.map((row) => (
                <tr key={row.feature}>
                  <th>{row.feature}</th>
                  {row.cells.map((cell, index) => (
                    <td key={`${row.feature}-${index}`} className={product.comparison.columns[index]?.highlight ? 'ours' : ''}>
                      {cell.mark === 'yes' ? (
                        <span className="mark">
                          <IconCheck />
                        </span>
                      ) : cell.mark === 'no' ? (
                        <span className="mark no">
                          <IconCross />
                        </span>
                      ) : (
                        cell.text
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        {product.benefits.map((benefit, index) => (
          <article key={benefit.title} className="benefit">
            <div className="benefit-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={benefit.src || placeholderForBenefit(benefit.imageNote, index)} alt={benefit.imageNote || benefit.title} />
            </div>
            <div>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="section" id="reviews">
        <div className="section-head center">
          <p className="kicker">{product.reviews.length > 0 ? 'Reviews' : 'Sample reviews'}</p>
          <h2>What drivers say</h2>
          {product.reviews.length === 0 ? (
            <p>Layout samples. Approved customer reviews replace these.</p>
          ) : null}
        </div>
        <div className="review-grid">
          {(product.reviews.length > 0 ? product.reviews : sampleReviews).map((review) => (
            <article key={review.id} className="review">
              <div className="review-top">
                <span className="avatar" aria-hidden="true">
                  {review.author.slice(0, 1)}
                </span>
                <div>
                  <strong>{review.author}</strong>
                  <p className="stars">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
                </div>
              </div>
              <p>{review.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="offer">
        <div>
          <p className="kicker">{product.guarantee.kicker}</p>
          <h2>{product.guarantee.heading}</h2>
          {paragraphs(product.guarantee.body).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Link className="button button-ghost" href="/pages/guarantee">
            Read the guarantee
          </Link>
        </div>
        <div className="offer-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/cushion-cab.jpg" alt="Cushion in a driver seat" />
        </div>
      </section>

      <section className="section faq">
        <div className="section-head center">
          <h2>Questions</h2>
        </div>
        {product.faqs.map((faq) => (
          <details key={faq.id}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
        <FinalAdd bundle={popular} />
      </section>
    </div>
  )
}
