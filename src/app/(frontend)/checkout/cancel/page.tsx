import Link from 'next/link'

export const metadata = {
  title: 'Checkout cancelled',
  robots: { index: false, follow: false },
}

export default function CancelPage() {
  return (
    <article className="wrap page">
      <h1>Checkout cancelled</h1>
      <p>No charge was made. Your bundle is still in the cart if you want to try again.</p>
      <Link className="button" href="/products/drivers-seat-cushion">
        Return to the cushion
      </Link>
    </article>
  )
}
