export interface ProductImage {
  id: string;
  sourceUrl: string;
  altText: string;
  title?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
}

export interface ProductAttribute {
  id?: string;
  name: string;
  options?: string[];
  visible?: boolean;
  variation?: boolean;
  value?: string;
}

export interface ProductVariation {
  id: string;
  databaseId: number;
  name: string;
  slug: string;
  sku?: string;
  price: string;
  regularPrice: string;
  salePrice?: string | null;
  stockStatus: 'IN_STOCK' | 'OUT_OF_STOCK' | 'ON_BACKORDER';
  stockQuantity?: number | null;
  image?: ProductImage | null;
  attributes?: {
    name: string;
    value: string;
  }[];
}

export type ProductType = 'SIMPLE' | 'VARIABLE' | 'EXTERNAL' | 'GROUPED';

export interface Product {
  id: string;
  databaseId: number;
  name: string;
  slug: string;
  sku?: string | null;
  oem?: string | null;
  brand?: string | null;
  rating?: number;
  reviewCount?: number;
  isGuaranteedFit?: boolean;
  isFlashDeal?: boolean;
  discountPercentage?: number | null;
  description?: string;
  shortDescription?: string;
  type: ProductType;
  image?: ProductImage | null;
  galleryImages?: ProductImage[];
  productCategories?: ProductCategory[];
  price?: string | null;
  regularPrice?: string | null;
  salePrice?: string | null;
  stockStatus: 'IN_STOCK' | 'OUT_OF_STOCK' | 'ON_BACKORDER';
  stockQuantity?: number | null;
  variations?: ProductVariation[];
  attributes?: ProductAttribute[];
  specs?: Record<string, string>;
  compatibleVehicles?: string[];
}

export interface SEOData {
  title: string;
  metaDesc: string;
  canonical: string;
  opengraphTitle?: string;
  opengraphDescription?: string;
  opengraphImage?: {
    sourceUrl: string;
  } | null;
  opengraphType?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: {
    sourceUrl: string;
  } | null;
  metaRobotsNoindex?: string;
  metaRobotsNofollow?: string;
}
