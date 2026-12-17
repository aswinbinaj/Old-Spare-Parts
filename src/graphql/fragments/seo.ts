import { gql } from '@apollo/client';

export const SEO_FIELDS = gql`
  fragment SeoFields on SEO {
    title
    metaDesc
    canonical
    opengraphTitle
    opengraphDescription
    opengraphImage {
      sourceUrl
    }
    opengraphType
    twitterTitle
    twitterDescription
    twitterImage {
      sourceUrl
    }
    metaRobotsNoindex
    metaRobotsNofollow
  }
`;
