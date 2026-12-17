import { gql } from '@apollo/client';

export const PRODUCT_IMAGE_FIELDS = gql`
  fragment ProductImageFields on MediaItem {
    id
    sourceUrl(size: LARGE)
    altText
    title
  }
`;

export const PRODUCT_FIELDS = gql`
  ${PRODUCT_IMAGE_FIELDS}
  fragment ProductFields on Product {
    id
    databaseId
    name
    slug
    sku
    description
    shortDescription
    type
    image {
      ...ProductImageFields
    }
    galleryImages {
      nodes {
        ...ProductImageFields
      }
    }
    productCategories {
      nodes {
        id
        name
        slug
      }
    }
    ... on SimpleProduct {
      price
      regularPrice
      salePrice
      stockStatus
      stockQuantity
    }
    ... on VariableProduct {
      price
      regularPrice
      salePrice
      stockStatus
      stockQuantity
      variations(first: 50) {
        nodes {
          id
          databaseId
          name
          slug
          sku
          price
          regularPrice
          salePrice
          stockStatus
          stockQuantity
          image {
            ...ProductImageFields
          }
          attributes {
            nodes {
              name
              value
            }
          }
        }
      }
      attributes {
        nodes {
          id
          name
          options
          visible
          variation
        }
      }
    }
  }
`;
