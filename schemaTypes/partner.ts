import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'partner',
  title: 'Partner',
  type: 'document',
  fields: [
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      description: 'The logo image for this partner. This will be displayed on the website to visually represent the partner company or brand.',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'The name of the partner company or brand.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'yearsPartnered',
      title: 'Years Partnered',
      type: 'array',
      of: [{ type: 'number' }],
      description: 'A list of years during which you have partnered with this company. For example: [2022, 2023].',
    }),
    defineField({
      name: 'altText',
      title: 'Alt Text',
      type: 'string',
      description:
        'Alternative text for the image and video for accessibility. This is a short description (e.g., "Acme Corp logo") that will be read aloud by screen readers for visually impaired users, and will also be shown if the image or video cannot be loaded. Alt text is important because it makes your website usable for people who cannot see the images or videos, and it also helps with SEO (search engine optimization).',
      validation: (rule) => rule.required(),
    }),
  ],
})