import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { paragraphs } from '@/lib/format'
import { getAllFaqs, getPage } from '@/lib/queries'

type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) return { title: 'Page' }
  return {
    title: page.seoTitle || page.title,
    description: page.seoDescription || page.intro || page.title,
    alternates: { canonical: `/pages/${page.slug}` },
  }
}

export default async function ContentPage({ params }: Args) {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) notFound()
  const faqs = slug === 'faq' ? await getAllFaqs() : []

  return (
    <article className="wrap page">
      <h1>{page.title}</h1>
      {page.intro ? <p className="lede">{page.intro}</p> : null}
      {paragraphs(page.body).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {faqs.length > 0 ? (
        <div className="faq">
          {faqs.map((faq) => (
            <details key={faq.id}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      ) : null}
    </article>
  )
}
