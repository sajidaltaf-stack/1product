import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'

export const Bundles: CollectionConfig = {
  slug: 'bundles',
  admin: {
    useAsTitle: 'label',
    defaultColumns: ['label', 'quantity', 'totalCents', 'mostPopular'],
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'product', type: 'relationship', relationTo: 'products', required: true },
    { name: 'label', type: 'text', required: true },
    { name: 'quantity', type: 'number', required: true, min: 1 },
    {
      name: 'totalCents',
      type: 'number',
      required: true,
      min: 0,
      admin: { description: 'Bundle total in cents. 11999 = $119.99 CAD.' },
    },
    { name: 'perUnitCents', type: 'number', required: true, min: 0 },
    { name: 'savingsText', type: 'text' },
    { name: 'mostPopular', type: 'checkbox', defaultValue: false },
    { name: 'sort', type: 'number', defaultValue: 0 },
  ],
}
