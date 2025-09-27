import { defineType, defineField } from 'sanity';

export const featuredPortfolioItem = defineType({
  name: 'featuredPortfolioItem',
  title: 'Featured Portfolio Item',
  type: 'document',
  fields: [
    defineField({
      name: 'portfolioItem',
      title: 'Portfolio Item',
      type: 'reference',
      to: [{ type: 'portfolioItem' }],
      description: 'The portfolio item to feature. This should be a reference to a portfolio item document.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Position',
      type: 'number',
      description: 'The order in which this item appears in the portfolio section. position 0: 1:1 video, position 1: 16:9, position 2: 9:16, position 3: 16:9, position 4: 1:1. The videos must be the correct ratio or else there will be blank spaces',
      validation: (rule) => rule.required().integer(),
    }),
  ],
}); 