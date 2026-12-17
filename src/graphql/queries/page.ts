import { gql } from '@apollo/client';
import { SEO_FIELDS } from '../fragments/seo';

export const GET_PAGE = gql`
  ${SEO_FIELDS}
  query GetPage($uri: ID!) {
    page(id: $uri, idType: URI) {
      id
      databaseId
      title
      content
      slug
      uri
      seo {
        ...SeoFields
      }
    }
  }
`;
