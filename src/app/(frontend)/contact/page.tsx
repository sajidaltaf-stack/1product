import type { Metadata } from 'next'

import { ContactForm } from '@/components/contact-form'
import { getSettings } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email the store. We reply within 24 hours.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage() {
  const settings = await getSettings()
  return (
    <article className="wrap page">
      <h1>Contact</h1>
      <p>
        Email <a href={`mailto:${settings.supportEmail}`}>{settings.supportEmail}</a>. We reply {settings.replyTime}.
      </p>
      <ContactForm />
    </article>
  )
}
