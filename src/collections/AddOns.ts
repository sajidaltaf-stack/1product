import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'

export const AddOns: CollectionConfig = {
  slug: 'add-ons',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'product', type: 'relationship', relationTo: 'products', required: true },
    { name: 'name', type: 'text', required: true },
    {
      name: 'priceCents',
      type: 'number',
      min: 0,
      admin: { description: 'Leave empty until the add-on has a real price. Amount is in cents.' },
    },
    { name: 'note', type: 'text' },
    {
      name: 'available',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Turn on only after priceCents is a real price you will charge.' },
    },
  ],
}
