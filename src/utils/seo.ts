import { Metadata } from 'next';
import { SEOData } from '@/types/product';
import { env } from '@/config/env';

/**
 * Normalizes backend URLs (from WordPress CMS) to point to the frontend site URL.
 * Essential for canonical URLs and social sharing tags.
 */
export function formatSeoUrl(url: string | null | undefined): string {
  if (!url) return '';
  
  try {
    // Dynamic replacement based on env configurations
    const wpUrl = env.WORDPRESS_URL.replace(/\/$/, '');
    const siteUrl = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
    
    return url.replace(new RegExp(wpUrl, 'g'), siteUrl);
  } catch (error) {
    console.error('Error formatting SEO URL:', error);
    return url;
  }
}

/**
 * Converts SEO fields from WordPress to Next.js Metadata format.
 */
export function toNextMetadata(
  seo: SEOData | null | undefined,
  fallback: Partial<Metadata> = {}
): Metadata {
  if (!seo) {
    return {
      title: fallback.title || 'Old Spare Parts',
      description: fallback.description || 'High-quality spare parts and accessories',
      alternates: {
        canonical: fallback.alternates?.canonical || env.NEXT_PUBLIC_SITE_URL,
      },
      ...fallback,
    };
  }

  const canonicalUrl = formatSeoUrl(seo.canonical) || env.NEXT_PUBLIC_SITE_URL;
  const noindex = seo.metaRobotsNoindex?.includes('noindex') ?? false;
  const nofollow = seo.metaRobotsNofollow?.includes('nofollow') ?? false;

  const images = seo.opengraphImage?.sourceUrl
    ? [{ url: seo.opengraphImage.sourceUrl, alt: seo.opengraphTitle || seo.title }]
    : [];

  return {
    title: seo.title || fallback.title || 'Store',
    description: seo.metaDesc || fallback.description || '',
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !noindex,
      follow: !nofollow,
    },
    openGraph: {
      title: seo.opengraphTitle || seo.title || '',
      description: seo.opengraphDescription || seo.metaDesc || '',
      url: canonicalUrl,
      siteName: fallback.openGraph?.siteName || 'Old Spare Parts',
      type: (seo.opengraphType || 'website') as any,
      images: images.length > 0 ? images : (fallback.openGraph?.images as any) || [],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.twitterTitle || seo.title || '',
      description: seo.twitterDescription || seo.metaDesc || '',
      images: seo.twitterImage?.sourceUrl
        ? [seo.twitterImage.sourceUrl]
        : (fallback.twitter?.images as any) || [],
    },
  };
}
