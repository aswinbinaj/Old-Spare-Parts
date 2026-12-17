import { gql } from '@apollo/client';

export const CATEGORY_FIELDS = gql`
  fragment CategoryFields on ProductCategory {
    id
    databaseId
    name
    slug
    description
    count
    image {
      id
      sourceUrl
      altText
    }
  }
`;
