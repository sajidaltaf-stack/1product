import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'sort'],
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'product', type: 'relationship', relationTo: 'products' },
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
    { name: 'sort', type: 'number', defaultValue: 0 },
  ],
}
