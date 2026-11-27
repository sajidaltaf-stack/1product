import type { CollectionConfig } from 'payload'

import { authenticated } from '../access'

export const PromoCodes: CollectionConfig = {
  slug: 'promo-codes',
  admin: {
    useAsTitle: 'code',
    defaultColumns: ['code', 'discountType', 'percent', 'amountCents', 'active'],
    description: 'Codes shoppers can redeem on the cart page. Inactive codes are rejected.',
  },
  access: {
    read: authenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'code',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'Stored in capitals, for example ROAD10.' },
    },
    {
      name: 'discountType',
      type: 'select',
      required: true,
      defaultValue: 'percent',
      options: [
        { label: 'Percent off the items', value: 'percent' },
        { label: 'Fixed amount off (cents)', value: 'fixed' },
      ],
    },
    {
      name: 'percent',
      type: 'number',
      min: 0,
      max: 100,
      admin: { description: 'Used when the type is percent. 10 means 10% off the items.' },
    },
    {
      name: 'amountCents',
      type: 'number',
      min: 0,
      admin: { description: 'Used when the type is fixed. 500 means $5.00 CAD off the items.' },
    },
    { name: 'active', type: 'checkbox', defaultValue: true },
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.code) data.code = String(data.code).trim().toUpperCase()
        return data
      },
    ],
  },
}
