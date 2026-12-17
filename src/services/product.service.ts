import { getApolloClient } from '@/graphql/client';
import {
  GET_PRODUCTS,
  GET_PRODUCT_BY_SLUG,
  GET_PRODUCTS_BY_CATEGORY,
} from '@/graphql/queries/product';
import { Product, ProductImage, SEOData } from '@/types/product';

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'prod-brake-kit-stage3',
    databaseId: 101,
    name: 'Elite Series Carbon-Ceramic Front Brake Kit - Stage 3',
    slug: 'elite-series-carbon-ceramic-front-brake-kit-stage-3',
    sku: 'MAP-KBK-992TX',
    oem: '991-351-401-RD',
    brand: 'Brembo',
    rating: 4.9,
    reviewCount: 124,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹1,49,990',
    regularPrice: '₹1,62,990',
    salePrice: '₹1,49,990',
    stockStatus: 'IN_STOCK',
    stockQuantity: 12,
    shortDescription:
      'Engineered for track-day enthusiasts demanding thermal resistance, zero brake fade, and instantaneous pedal bite under extreme deceleration.',
    description: `
      <p>The Elite Series Stage 3 Carbon-Ceramic front brake kit is the pinnacle of automotive braking performance. Developed in partnership with championship racing teams, this system combines forged monobloc aluminum calipers with cross-drilled carbon-ceramic composite rotors.</p>
      <h4>Key Features:</h4>
      <ul>
        <li>6-piston monobloc front calipers machined from aerospace-grade aluminum.</li>
        <li>380mm x 34mm floating vented carbon-ceramic disc assemblies.</li>
        <li>Multi-layer stainless steel braided brake lines with PTFE inner liner.</li>
        <li>High-friction track/street compound ceramic brake pads included.</li>
        <li>Reduces unsprung rotating mass by up to 45% compared to cast iron rotors.</li>
      </ul>
    `,
    image: {
      id: 'img-main',
      sourceUrl:
        'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=800&q=80',
      altText: 'Elite Series Carbon-Ceramic Front Brake Kit',
      title: 'Brake Kit Assembly',
    },
    galleryImages: [
      {
        id: 'img-1',
        sourceUrl:
          'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=800&q=80',
        altText: 'Brembo Caliper Detail',
      },
      {
        id: 'img-2',
        sourceUrl:
          'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
        altText: 'Slotted Rotor Detail',
      },
      {
        id: 'img-3',
        sourceUrl:
          'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
        altText: 'Brake Pads Set',
      },
      {
        id: 'img-4',
        sourceUrl:
          'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
        altText: 'Stainless Braided Lines',
      },
      {
        id: 'img-5',
        sourceUrl:
          'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80',
        altText: 'Installation Hardware Box',
      },
    ],
    productCategories: [
      { id: 'cat-brakes', name: 'Braking System', slug: 'brakes' },
      { id: 'cat-kits', name: 'Brake Kits', slug: 'brake-kits' },
    ],
    compatibleVehicles: ['Porsche 911 (992) GT3', 'Porsche 911 Turbo S'],
  },
  {
    id: 'prod-caliper-red',
    databaseId: 102,
    name: 'High-Performance Front Brake Caliper - Red',
    slug: 'high-performance-front-brake-caliper-red',
    sku: 'MAP-CAL-882RD',
    brand: 'Brembo',
    rating: 4.8,
    reviewCount: 96,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹34,990',
    regularPrice: '₹34,990',
    stockStatus: 'IN_STOCK',
    stockQuantity: 18,
    image: {
      id: 'img-caliper',
      sourceUrl:
        'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=800&q=80',
      altText: 'High-Performance Front Brake Caliper',
    },
    productCategories: [
      { id: 'cat-brakes', name: 'Braking System', slug: 'brakes' },
    ],
  },
  {
    id: 'prod-akebono-pads',
    databaseId: 103,
    name: 'Euro Ultra-Premium Brake Pad Kit',
    slug: 'euro-ultra-premium-brake-pad-kit',
    sku: 'MAP-PAD-AK10',
    brand: 'Akebono',
    rating: 4.9,
    reviewCount: 210,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹6,990',
    regularPrice: '₹6,990',
    stockStatus: 'IN_STOCK',
    stockQuantity: 34,
    image: {
      id: 'img-pads',
      sourceUrl:
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
      altText: 'Euro Ultra-Premium Brake Pad Kit',
    },
    productCategories: [
      { id: 'cat-brakes', name: 'Braking System', slug: 'brakes' },
    ],
  },
  {
    id: 'prod-centric-rotor',
    databaseId: 104,
    name: 'C-Tek Standard Brake Rotor',
    slug: 'c-tek-standard-brake-rotor',
    sku: 'MAP-ROT-CT01',
    brand: 'Centric',
    rating: 4.6,
    reviewCount: 78,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹3,790',
    regularPrice: '₹3,790',
    stockStatus: 'IN_STOCK',
    stockQuantity: 50,
    image: {
      id: 'img-rotor',
      sourceUrl:
        'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
      altText: 'C-Tek Standard Brake Rotor',
    },
    productCategories: [
      { id: 'cat-brakes', name: 'Braking System', slug: 'brakes' },
    ],
  },
  {
    id: 'prod-stoptech-lines',
    databaseId: 105,
    name: 'Stainless Steel Braided Brake Lines',
    slug: 'stainless-steel-braided-brake-lines',
    sku: 'MAP-LIN-ST99',
    brand: 'StopTech',
    rating: 4.9,
    reviewCount: 142,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹14,990',
    regularPrice: '₹14,990',
    stockStatus: 'IN_STOCK',
    stockQuantity: 22,
    image: {
      id: 'img-lines',
      sourceUrl:
        'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
      altText: 'Stainless Steel Braided Brake Lines',
    },
    productCategories: [
      { id: 'cat-brakes', name: 'Braking System', slug: 'brakes' },
    ],
  },
  {
    id: 'prod-powerstop-kit',
    databaseId: 106,
    name: 'Z23 Evolution Sport Brake Kit',
    slug: 'z23-evolution-sport-brake-kit',
    sku: 'MAP-EVO-Z23',
    brand: 'PowerStop',
    rating: 4.8,
    reviewCount: 184,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹25,990',
    regularPrice: '₹25,990',
    stockStatus: 'IN_STOCK',
    stockQuantity: 15,
    image: {
      id: 'img-powerstop',
      sourceUrl:
        'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80',
      altText: 'Z23 Evolution Sport Brake Kit',
    },
    productCategories: [
      { id: 'cat-brakes', name: 'Braking System', slug: 'brakes' },
    ],
  },
  {
    id: 'prod-hawk-pads',
    databaseId: 107,
    name: 'HPS 5.0 High Performance Pads',
    slug: 'hps-5-0-high-performance-pads',
    sku: 'MAP-HWK-50',
    brand: 'Hawk',
    rating: 4.9,
    reviewCount: 95,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹7,990',
    regularPrice: '₹7,990',
    stockStatus: 'IN_STOCK',
    stockQuantity: 40,
    image: {
      id: 'img-hawk',
      sourceUrl:
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
      altText: 'HPS 5.0 High Performance Pads',
    },
    productCategories: [
      { id: 'cat-brakes', name: 'Braking System', slug: 'brakes' },
    ],
  },
  {
    id: 'prod-wagner-shoe',
    databaseId: 108,
    name: 'QuickStop Rear Brake Shoe Set',
    slug: 'quickstop-rear-brake-shoe-set',
    sku: 'MAP-WAG-QS',
    brand: 'Wagner',
    rating: 4.7,
    reviewCount: 52,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹2,790',
    regularPrice: '₹2,790',
    stockStatus: 'IN_STOCK',
    stockQuantity: 28,
    image: {
      id: 'img-wagner',
      sourceUrl:
        'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=800&q=80',
      altText: 'QuickStop Rear Brake Shoe Set',
    },
    productCategories: [
      { id: 'cat-brakes', name: 'Braking System', slug: 'brakes' },
    ],
  },
  // Homepage Trending Essentials items
  {
    id: 'prod-kn-filter',
    databaseId: 109,
    name: 'High-Flow Performance Air Filter 33-2129',
    slug: 'high-flow-performance-air-filter-33-2129',
    sku: 'MAP-KN-332129',
    brand: 'K&N Engineering',
    rating: 4.8,
    reviewCount: 310,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹3,590',
    regularPrice: '₹3,590',
    stockStatus: 'IN_STOCK',
    stockQuantity: 45,
    image: {
      id: 'img-filter',
      sourceUrl:
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
      altText: 'High-Flow Performance Air Filter',
    },
    productCategories: [
      { id: 'cat-engine', name: 'Engine Components', slug: 'engine' },
    ],
  },
  {
    id: 'prod-mobil-oil',
    databaseId: 110,
    name: 'Advanced Full Synthetic 5W-30 Motor Oil',
    slug: 'advanced-full-synthetic-5w-30-motor-oil',
    sku: 'MAP-MOB-5W30',
    brand: 'Mobil 1',
    rating: 4.9,
    reviewCount: 520,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹3,190',
    regularPrice: '₹3,190',
    stockStatus: 'IN_STOCK',
    stockQuantity: 120,
    image: {
      id: 'img-oil',
      sourceUrl:
        'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
      altText: 'Mobil 1 Motor Oil Bottle',
    },
    productCategories: [
      { id: 'cat-engine', name: 'Engine Components', slug: 'engine' },
    ],
  },
  {
    id: 'prod-kw-coilover',
    databaseId: 111,
    name: 'KW Variant 3 Coilover Kit - Performance Series',
    slug: 'kw-variant-3-coilover-kit-performance-series',
    sku: 'MAP-KW-V3',
    brand: 'KW Suspensions',
    rating: 4.9,
    reviewCount: 142,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹1,74,990',
    regularPrice: '₹1,74,990',
    stockStatus: 'IN_STOCK',
    stockQuantity: 8,
    image: {
      id: 'img-coilover',
      sourceUrl:
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
      altText: 'KW Coilover Kit',
    },
    productCategories: [
      { id: 'cat-suspension', name: 'Suspension', slug: 'suspension' },
    ],
  },
  {
    id: 'prod-philips-led',
    databaseId: 112,
    name: 'X-tremeUltinon Gen2 LED Headlight Bulbs',
    slug: 'x-tremeultinon-gen2-led-headlight-bulbs',
    sku: 'MAP-PHI-H7LED',
    brand: 'Philips',
    rating: 4.7,
    reviewCount: 89,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹14,990',
    regularPrice: '₹14,990',
    stockStatus: 'IN_STOCK',
    stockQuantity: 24,
    image: {
      id: 'img-led',
      sourceUrl:
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
      altText: 'Philips LED Headlight Bulbs',
    },
    productCategories: [
      { id: 'cat-lighting', name: 'Lighting', slug: 'lighting' },
    ],
  },
];

// Flash Deals items
export const FLASH_DEALS: (Product & { savePercent: number })[] = [
  {
    id: 'deal-ngk-spark',
    databaseId: 201,
    name: 'NGK Iridium Spark Plugs',
    slug: 'ngk-iridium-spark-plugs',
    sku: 'MAP-NGK-IR',
    brand: 'NGK',
    rating: 4.9,
    reviewCount: 380,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹1,090',
    regularPrice: '₹1,350',
    salePrice: '₹1,090',
    stockStatus: 'IN_STOCK',
    savePercent: 19,
    image: {
      id: 'img-spark',
      sourceUrl:
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
      altText: 'NGK Iridium Spark Plugs',
    },
  },
  {
    id: 'deal-brembo-rotors',
    databaseId: 202,
    name: 'Brembo Slotted Rotors',
    slug: 'brembo-slotted-rotors',
    sku: 'MAP-BRM-SLOT',
    brand: 'Brembo',
    rating: 4.9,
    reviewCount: 215,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹12,490',
    regularPrice: '₹15,990',
    salePrice: '₹12,490',
    stockStatus: 'IN_STOCK',
    savePercent: 22,
    image: {
      id: 'img-slotted',
      sourceUrl:
        'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
      altText: 'Brembo Slotted Rotors',
    },
  },
];

// Related Products for Product Detail Page
export const RELATED_PRODUCTS: Product[] = [
  {
    id: 'rel-fluid',
    databaseId: 301,
    name: 'Racing Brake Fluid DOT 4 - 500ml',
    slug: 'racing-brake-fluid-dot-4-500ml',
    sku: 'MAP-MOT-DOT4',
    brand: 'Motul',
    rating: 4.9,
    reviewCount: 160,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹1,199',
    regularPrice: '₹1,199',
    stockStatus: 'IN_STOCK',
    image: {
      id: 'img-fluid',
      sourceUrl:
        'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
      altText: 'Racing Brake Fluid',
    },
  },
  {
    id: 'rel-rear-pads',
    databaseId: 302,
    name: 'Performance Rear Brake Pad Set',
    slug: 'performance-rear-brake-pad-set',
    sku: 'MAP-PAG-RRPAD',
    brand: 'Pagid Racing',
    rating: 4.8,
    reviewCount: 88,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹14,990',
    regularPrice: '₹14,990',
    stockStatus: 'IN_STOCK',
    image: {
      id: 'img-rearpad',
      sourceUrl:
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
      altText: 'Performance Rear Brake Pad Set',
    },
  },
  {
    id: 'rel-lines-rear',
    databaseId: 303,
    name: 'Braided Brake Line Kit (Rear)',
    slug: 'braided-brake-line-kit-rear',
    sku: 'MAP-GDR-RR',
    brand: 'Goodridge',
    rating: 4.9,
    reviewCount: 54,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹8,490',
    regularPrice: '₹8,490',
    stockStatus: 'IN_STOCK',
    image: {
      id: 'img-lines-rr',
      sourceUrl:
        'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
      altText: 'Braided Brake Line Kit (Rear)',
    },
  },
  {
    id: 'rel-anti-seize',
    databaseId: 304,
    name: 'Hub Preparation & Anti-Seize Kit',
    slug: 'hub-preparation-anti-seize-kit',
    sku: 'MAP-PRM-HUB',
    brand: 'Permatex',
    rating: 4.7,
    reviewCount: 42,
    isGuaranteedFit: true,
    type: 'SIMPLE',
    price: '₹3,390',
    regularPrice: '₹3,390',
    stockStatus: 'IN_STOCK',
    image: {
      id: 'img-antiseize',
      sourceUrl:
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
      altText: 'Hub Preparation Kit',
    },
  },
];

function mapImage(node: any): ProductImage | null {
  if (!node || !node.sourceUrl) return null;
  return {
    id: node.id || 'img',
    sourceUrl: node.sourceUrl,
    altText: node.altText || node.title || 'Product Image',
    title: node.title || '',
  };
}

function mapProduct(node: any): Product {
  if (!node) {
    throw new Error('Product node is null or undefined');
  }

  return {
    id: node.id,
    databaseId: node.databaseId,
    name: node.name || '',
    slug: node.slug || '',
    sku: node.sku || null,
    description: node.description || '',
    shortDescription: node.shortDescription || '',
    type: (node.type || 'SIMPLE') as any,
    image: mapImage(node.image),
    galleryImages:
      node.galleryImages?.nodes?.map((img: any) => mapImage(img)).filter(Boolean) ||
      [],
    productCategories:
      node.productCategories?.nodes?.map((cat: any) => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
      })) || [],
    price: node.price || null,
    regularPrice: node.regularPrice || null,
    salePrice: node.salePrice || null,
    stockStatus: node.stockStatus || 'IN_STOCK',
    stockQuantity: node.stockQuantity || null,
  };
}

const hasLiveWordPress = (): boolean => {
  const url = process.env.WORDPRESS_GRAPHQL_URL;
  return Boolean(url && !url.includes('cms.example.com'));
};

export class ProductService {
  /**
   * Fetches a paginated list of products.
   * Leverages WPGraphQL when online, otherwise provides high-fidelity fallback items.
   */
  static async getProducts(
    params: {
      first?: number;
      after?: string;
      where?: any;
      categorySlug?: string;
      search?: string;
      revalidate?: number;
    } = {}
  ): Promise<{
    products: Product[];
    hasNextPage: boolean;
    endCursor: string | null;
  }> {
    const { first = 12, after, where, categorySlug, search } = params;

    if (hasLiveWordPress()) {
      try {
        const client = getApolloClient();
        const { data, error } = await client.query<any>({
          query: GET_PRODUCTS,
          variables: { first, after, where },
          context: {
            fetchOptions: {
              next: {
                revalidate: 3600,
                tags: ['products'],
              },
            },
          },
        });

        if (!error && data?.products?.nodes?.length > 0) {
          const productsNodes = data.products.nodes;
          const products = productsNodes.map((node: any) => mapProduct(node));
          return {
            products,
            hasNextPage: data.products.pageInfo?.hasNextPage || false,
            endCursor: data.products.pageInfo?.endCursor || null,
          };
        }
      } catch {
        // Continue to fallback
      }
    }

    // Filter fallback catalog
    let list = [...FALLBACK_PRODUCTS];

    if (categorySlug) {
      list = list.filter((p) =>
        p.productCategories?.some(
          (c) =>
            c.slug.toLowerCase() === categorySlug.toLowerCase() ||
            c.name.toLowerCase().includes(categorySlug.toLowerCase())
        )
      );
    }

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.sku?.toLowerCase().includes(q)
      );
    }

    return {
      products: list.slice(0, first),
      hasNextPage: list.length > first,
      endCursor: null,
    };
  }

  /**
   * Fetches a single product by its slug.
   */
  static async getProductBySlug(
    slug: string,
    revalidate = 3600
  ): Promise<{ product: Product | null; seo: SEOData | null }> {
    if (!slug) return { product: null, seo: null };

    if (hasLiveWordPress()) {
      try {
        const client = getApolloClient();
        const { data, error } = await client.query<any>({
          query: GET_PRODUCT_BY_SLUG,
          variables: { slug },
          context: {
            fetchOptions: {
              next: {
                revalidate,
                tags: [`product-${slug}`],
              },
            },
          },
        });

        if (!error && data?.product) {
          const product = mapProduct(data.product);
          return { product, seo: data.product.seo || null };
        }
      } catch {
        // Continue to fallback
      }
    }

    // Match in fallback items
    const match =
      FALLBACK_PRODUCTS.find((p) => p.slug === slug) ||
      FALLBACK_PRODUCTS[0]; // default to flagship brake kit if slug doesn't match

    const seo: SEOData = {
      title: `${match.name} | Old Spare Parts`,
      metaDesc: match.shortDescription || 'Precision automotive replacement parts.',
      canonical: `https://oldspareparts.com/product/${match.slug}`,
    };

    return { product: match, seo };
  }

  /**
   * Retrieves flash deals with countdown and discount badges.
   */
  static getFlashDeals() {
    return FLASH_DEALS;
  }

  /**
   * Retrieves related products for a product detail view.
   */
  static getRelatedProducts(currentSlug?: string) {
    return RELATED_PRODUCTS;
  }
}
