import { gql } from '@apollo/client';
import { PRODUCT_FIELDS } from '../fragments/product';
import { SEO_FIELDS } from '../fragments/seo';
import { CATEGORY_FIELDS } from '../fragments/category';

export const GET_PRODUCTS = gql`
  ${PRODUCT_FIELDS}
  query GetProducts($first: Int, $after: String, $where: ProductToQueryConnectionWhereArgs) {
    products(first: $first, after: $after, where: $where) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        ...ProductFields
      }
    }
  }
`;

export const GET_PRODUCT_BY_SLUG = gql`
  ${PRODUCT_FIELDS}
  ${SEO_FIELDS}
  query GetProductBySlug($slug: ID!) {
    product(id: $slug, idType: SLUG) {
      ...ProductFields
      seo {
        ...SeoFields
      }
    }
  }
`;

export const GET_PRODUCTS_BY_CATEGORY = gql`
  ${PRODUCT_FIELDS}
  ${CATEGORY_FIELDS}
  ${SEO_FIELDS}
  query GetProductsByCategory($categorySlug: ID!, $first: Int, $after: String) {
    productCategory(id: $categorySlug, idType: SLUG) {
      ...CategoryFields
      seo {
        ...SeoFields
      }
      products(first: $first, after: $after) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          ...ProductFields
        }
      }
    }
  }
`;
