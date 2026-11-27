import type { FieldAccess, GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'

const staffOnly: FieldAccess = ({ req }) => Boolean(req.user)

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: anyone,
    update: authenticated,
  },
  fields: [
    { name: 'brandName', type: 'text', required: true },
    { name: 'supportEmail', type: 'text', required: true },
    { name: 'announcement', type: 'text', required: true },
    { name: 'replyTime', type: 'text', defaultValue: 'within 24 hours' },
    { name: 'priceNote', type: 'text', defaultValue: 'Prices in CAD, duties included' },
    {
      name: 'shippingLabel',
      type: 'text',
      defaultValue: 'Shipping',
      admin: { description: 'Shown on the cart. Use Shipping, or a name such as Ground shipping.' },
    },
    {
      name: 'shippingCents',
      type: 'number',
      defaultValue: 0,
      min: 0,
      admin: { description: 'Flat shipping in cents. 0 is free and still shows on the cart as $0.00.' },
    },
    {
      name: 'taxLabel',
      type: 'text',
      defaultValue: 'Tax',
      admin: { description: 'Shown on the cart. This is your rate, not a hard-coded GST/HST table.' },
    },
    {
      name: 'taxPercent',
      type: 'number',
      defaultValue: 0,
      min: 0,
      admin: {
        description: 'Percent of the item total after any redeem code. 0 shows as $0.00. Shipping is not taxed.',
      },
    },
    {
      label: 'Stripe',
      type: 'collapsible',
      admin: {
        description:
          'Save keys here to turn on checkout without editing the server environment. Leave a field blank to keep using the environment variable. These fields are hidden from the public site.',
      },
      fields: [
        {
          name: 'stripePublishableKey',
          type: 'text',
          access: { read: staffOnly, update: staffOnly },
          admin: { description: 'pk_test_… or pk_live_…' },
        },
        {
          name: 'stripeSecretKey',
          type: 'text',
          access: { read: staffOnly, update: staffOnly },
          admin: { description: 'sk_test_… or sk_live_…' },
        },
        {
          name: 'stripeWebhookSecret',
          type: 'text',
          access: { read: staffOnly, update: staffOnly },
          admin: { description: 'whsec_… from the webhook endpoint {SITE_URL}/stripe/webhook' },
        },
      ],
    },
    { name: 'deliveryMinDays', type: 'number', required: true, defaultValue: 8, min: 1 },
    { name: 'deliveryMaxDays', type: 'number', required: true, defaultValue: 14, min: 1 },
    {
      name: 'deliveryConfirmed',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Leave off until measured delivery times replace the [8–14] business day placeholder.',
      },
    },
    { name: 'heroEyebrow', type: 'text' },
    { name: 'heroTitle', type: 'text' },
    { name: 'heroBody', type: 'textarea' },
    { name: 'storyHeading', type: 'text' },
    { name: 'storyBody', type: 'textarea' },
    {
      name: 'reasons',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    { name: 'expertHeading', type: 'text' },
    { name: 'expertBody', type: 'textarea' },
    {
      name: 'expertPoints',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
  ],
}
