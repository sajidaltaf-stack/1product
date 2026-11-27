import type { CollectionConfig } from 'payload'

import { authenticated } from '../access'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    useAsTitle: 'orderNumber',
    defaultColumns: ['orderNumber', 'email', 'totalCents', 'status', 'trackingNumber'],
  },
  access: {
    read: authenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'orderNumber', type: 'text', required: true, unique: true, index: true },
    { name: 'stripeSessionId', type: 'text', required: true, unique: true },
    { name: 'email', type: 'email', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'paid',
      options: [
        { label: 'Paid', value: 'paid' },
        { label: 'Fulfilled', value: 'fulfilled' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
    },
    { name: 'currency', type: 'text', required: true, defaultValue: 'cad' },
    { name: 'totalCents', type: 'number', required: true, min: 0 },
    { name: 'shippingCents', type: 'number', required: true, defaultValue: 0, min: 0 },
    {
      name: 'lineItems',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'quantity', type: 'number', required: true, min: 1 },
        { name: 'amountCents', type: 'number', required: true, min: 0 },
      ],
    },
    { name: 'shippingAddress', type: 'textarea' },
    {
      name: 'trackingNumber',
      type: 'text',
      admin: { description: 'Leave empty until the shipment has a tracking number.' },
    },
  ],
}
