import { Suspense } from 'react';
import { Metadata } from 'next';
import { ProductService } from '@/services/product.service';
import { ProductsCatalogView } from '@/components/product/ProductsCatalogView';

export const metadata: Metadata = {
  title: 'Shop Spare Parts & Upgrades | Eluvathingal Spare Parts',
  description:
    'Browse our catalog of high-performance calipers, rotors, ceramic pads, engine components, and suspension upgrades with guaranteed vehicle fitment.',
  alternates: {
    canonical: '/products',
  },
};

export default async function ProductsPage() {
  const { products } = await ProductService.getProducts({
    first: 24,
    revalidate: 3600,
  });

  return (
    <div className="min-h-screen bg-white">
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500">Loading catalog...</div>}>
        <ProductsCatalogView initialProducts={products} />
      </Suspense>
    </div>
  );
}
