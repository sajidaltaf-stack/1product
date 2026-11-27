import type { CollectionConfig } from 'payload'

import { approvedReviewOrUser, authenticated } from '../access'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'author',
    defaultColumns: ['author', 'rating', 'approved', 'product'],
  },
  access: {
    read: approvedReviewOrUser,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'product', type: 'relationship', relationTo: 'products', required: true },
    { name: 'author', type: 'text', required: true },
    { name: 'rating', type: 'number', required: true, min: 1, max: 5 },
    { name: 'body', type: 'textarea', required: true },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      name: 'approved',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'The storefront hides this review until you approve it.' },
    },
  ],
}
