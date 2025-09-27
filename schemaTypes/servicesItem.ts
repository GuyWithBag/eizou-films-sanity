import { defineType, defineField } from 'sanity';

export const servicesItem = defineType({
  name: 'servicesItem',
  title: 'Services Item',
  type: 'document',
  fields: [
    defineField({
      name: 'position',
      title: 'Position',
      type: 'number',
      description: 'The order in which this service appears. Lower numbers appear first.',
      validation: (rule) => rule.required().integer(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The name of the service being offered.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'string',
      description: 'A short summary of what this service provides.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      description: 'A representative image for this service.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'altText',
      title: 'Alt Text',
      type: 'string',
      description:
        'Alternative text for the image and video for accessibility. This is a short description (e.g., "Acme Corp logo") that will be read aloud by screen readers for visually impaired users, and will also be shown if the image or video cannot be loaded. Alt text is important because it makes your website usable for people who cannot see the images or videos, and it also helps with SEO (search engine optimization).',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ariaLabel',
      title: 'Aria Label',
      type: 'string',
      description:
        'ARIA label for accessibility, describing the partner item. This is a hidden label used by assistive technologies (like screen readers) to help people with disabilities understand what this item is about. Use a phrase like "Visit Acme Corp website" or "Learn more about our partner Acme Corp". ARIA labels are important because they provide extra context for users who rely on assistive technology, making your website more inclusive and compliant with accessibility standards.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'video',
      title: 'Video',
      type: 'mux.video',
      description: 'A small preview video for the service item.',
      validation: (rule) => rule.optional(),
    }),
  ],
});