import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrUser } from '../access'

const mark = {
  name: 'mark',
  type: 'select' as const,
  required: true,
  defaultValue: 'text',
  options: [
    { label: 'Yes', value: 'yes' },
    { label: 'No', value: 'no' },
    { label: 'Text', value: 'text' },
  ],
}

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'status', 'basePriceCents'],
  },
  access: {
    read: publishedOrUser,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
    },
    { name: 'summary', type: 'textarea', required: true },
    {
      name: 'basePriceCents',
      type: 'number',
      required: true,
      min: 0,
      admin: { description: 'Single-unit price in cents. 6999 = $69.99 CAD.' },
    },
    {
      name: 'bullets',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'shots',
      type: 'array',
      labels: { singular: 'Shot', plural: 'Gallery' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'caption', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'clipTicker',
      type: 'array',
      labels: { singular: 'Scrolling phrase', plural: 'Scrolling bar' },
      admin: { description: 'Short phrases in the black bar on the product page. They repeat on their own.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'clipHeading',
      type: 'text',
      admin: { description: 'Line under the black bar, before the orange words.' },
    },
    {
      name: 'clipAccent',
      type: 'text',
      admin: { description: 'Orange words at the end of that line.' },
    },
    { name: 'clipBody', type: 'textarea' },
    {
      name: 'clips',
      type: 'array',
      labels: { singular: 'Clip', plural: 'Portrait clips' },
      admin: {
        description:
          'Portrait cards under the scrolling bar. Upload a video to make the card play. The poster image shows before play, and is the whole card when there is no video.',
      },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'poster', type: 'upload', relationTo: 'media' },
        { name: 'video', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'howItWorks',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    {
      name: 'demo',
      type: 'group',
      fields: [
        { name: 'kicker', type: 'text' },
        { name: 'heading', type: 'text' },
        { name: 'body', type: 'textarea' },
        { name: 'note', type: 'text' },
      ],
    },
    {
      name: 'comparison',
      type: 'group',
      fields: [
        { name: 'heading', type: 'text' },
        {
          name: 'columns',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'highlight', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          name: 'rows',
          type: 'array',
          fields: [
            { name: 'feature', type: 'text', required: true },
            {
              name: 'cells',
              type: 'array',
              fields: [mark, { name: 'text', type: 'text' }],
            },
          ],
        },
      ],
    },
    {
      name: 'benefits',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
        { name: 'imageNote', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'guarantee',
      type: 'group',
      fields: [
        { name: 'kicker', type: 'text' },
        { name: 'heading', type: 'text' },
        { name: 'body', type: 'textarea' },
      ],
    },
    { name: 'seoTitle', type: 'text' },
    { name: 'seoDescription', type: 'textarea' },
  ],
}
