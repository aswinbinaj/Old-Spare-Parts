import { z } from 'zod';

const clientSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
});

const serverSchema = z.object({
  WORDPRESS_GRAPHQL_URL: z.string().url(),
  WORDPRESS_URL: z.string().url(),
  REVALIDATION_SECRET: z.string().min(8),
});

const isServer = typeof window === 'undefined';

export interface Env {
  NEXT_PUBLIC_SITE_URL: string;
  WORDPRESS_GRAPHQL_URL: string;
  WORDPRESS_URL: string;
  REVALIDATION_SECRET: string;
}

const getEnv = (): Env => {
  const clientParsed = clientSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  });

  if (!clientParsed.success) {
    console.error('❌ Invalid client environment variables:', clientParsed.error.format());
    throw new Error('Invalid environment variables');
  }

  if (isServer) {
    const serverParsed = serverSchema.safeParse({
      WORDPRESS_GRAPHQL_URL: process.env.WORDPRESS_GRAPHQL_URL,
      WORDPRESS_URL: process.env.WORDPRESS_URL,
      REVALIDATION_SECRET: process.env.REVALIDATION_SECRET,
    });

    if (!serverParsed.success) {
      console.error('❌ Invalid server environment variables:', serverParsed.error.format());
      throw new Error('Invalid environment variables');
    }

    return {
      ...clientParsed.data,
      ...serverParsed.data,
    };
  }

  return {
    ...clientParsed.data,
    WORDPRESS_GRAPHQL_URL: process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL || 'https://cms.example.com/graphql',
    WORDPRESS_URL: process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://cms.example.com',
    REVALIDATION_SECRET: '',
  };
};

export const env = getEnv();
