import { type SchemaTypeDefinition } from 'sanity'
import { portfolioItem } from './portfolioItem';
import { servicesItem } from './servicesItem';
import { featuredPortfolioItem } from './featuredPortfolioItem';
import partner from './partner';


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [portfolioItem, servicesItem, featuredPortfolioItem, partner],
}
