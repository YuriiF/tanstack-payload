import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'product',
  access: {
    read: () => true,
    create: () => true,
  },
  fields: [
    {
      name: 'productID',
      type: 'text',
      required: true,
    },
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'shortDescription',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'text',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'ingredients',
      type: 'array',
      fields: [
        {
          name: 'ingredient',
          type: 'text',
        },
      ],
    },
  ],
}
