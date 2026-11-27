import Link from 'next/link'

export default function NotFound() {
  return (
    <article className="wrap page">
      <h1>Page not found</h1>
      <p>That page is not on this store.</p>
      <Link className="button" href="/">
        Back home
      </Link>
    </article>
  )
}
