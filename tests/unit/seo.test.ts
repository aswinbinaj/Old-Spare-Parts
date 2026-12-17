import { toNextMetadata, formatSeoUrl } from '../../src/utils/seo';
import { SEOData } from '../../src/types/product';

describe('SEO Utility Tests', () => {
  describe('formatSeoUrl', () => {
    it('replaces the backend WordPress URL with the frontend site URL', () => {
      const wpUrl = 'https://cms.example.com/product/carburetor-spark-plug';
      const result = formatSeoUrl(wpUrl);
      
      // Since local .env NEXT_PUBLIC_SITE_URL=http://localhost:3000
      expect(result).toBe('http://localhost:3000/product/carburetor-spark-plug');
    });

    it('returns empty string if URL is not provided', () => {
      expect(formatSeoUrl(null)).toBe('');
      expect(formatSeoUrl(undefined)).toBe('');
    });
  });

  describe('toNextMetadata', () => {
    it('generates standard fallback metadata when seo input is null', () => {
      const metadata = toNextMetadata(null, { title: 'Fallback Title' });
      expect(metadata.title).toBe('Fallback Title');
      expect(metadata.alternates?.canonical).toBe('http://localhost:3000');
    });

    it('successfully maps SEOData to Next.js Metadata fields', () => {
      const mockSeo: SEOData = {
        title: 'Premium Engine Part | Shop',
        metaDesc: 'This is the description of the engine part.',
        canonical: 'https://cms.example.com/product/engine-part',
        metaRobotsNoindex: 'noindex',
        metaRobotsNofollow: 'follow',
        opengraphTitle: 'OG Title',
        opengraphDescription: 'OG Desc',
        opengraphImage: {
          sourceUrl: 'https://cms.example.com/wp-content/uploads/image.jpg',
        },
      };

      const result = toNextMetadata(mockSeo);
      expect(result.title).toBe('Premium Engine Part | Shop');
      expect(result.description).toBe('This is the description of the engine part.');
      expect(result.alternates?.canonical).toBe('http://localhost:3000/product/engine-part');
      expect(result.robots).toEqual({ index: false, follow: true });
      expect(result.openGraph?.title).toBe('OG Title');
      expect(result.openGraph?.images).toEqual([
        {
          url: 'https://cms.example.com/wp-content/uploads/image.jpg',
          alt: 'OG Title',
        },
      ]);
    });
  });
});
