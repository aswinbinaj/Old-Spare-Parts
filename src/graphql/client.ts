import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { env } from '@/config/env';

/**
 * Creates a new Apollo Client instance.
 * For Server Components, a new client should be instantiated per request
 * to prevent cross-request state leakage.
 */
export function getApolloClient() {
  return new ApolloClient({
    link: new HttpLink({
      uri: env.WORDPRESS_GRAPHQL_URL,
      fetch: (uri, options) => {
        // Use the native fetch which Next.js overrides to support caching and revalidation
        return fetch(uri, {
          ...options,
        });
      },
    }),
    cache: new InMemoryCache(),
    defaultOptions: {
      query: {
        fetchPolicy: 'no-cache',
      },
      watchQuery: {
        fetchPolicy: 'no-cache',
      },
    },
  });
}
