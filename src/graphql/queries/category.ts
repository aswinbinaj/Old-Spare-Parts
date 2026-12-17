import { gql } from '@apollo/client';
import { CATEGORY_FIELDS } from '../fragments/category';

export const GET_CATEGORIES = gql`
  ${CATEGORY_FIELDS}
  query GetCategories($first: Int, $after: String) {
    productCategories(first: $first, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        ...CategoryFields
      }
    }
  }
`;
