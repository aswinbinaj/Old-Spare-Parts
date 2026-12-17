import { Suspense } from 'react';
import { Metadata } from 'next';
import { ProductService } from '@/services/product.service';
import { ProductsCatalogView } from '@/components/product/ProductsCatalogView';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const capitalized = slug.charAt(0).toUpperCase() + slug.slice(1);
  return {
    title: `${capitalized} Parts & Upgrades | Eluvathingal Spare Parts`,
    description: `High-durability OEM and aftermarket ${slug} components with verified vehicle fitment.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const { products } = await ProductService.getProducts({
    first: 24,
  });

  return (
    <div className="min-h-screen bg-white">
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500">Loading category...</div>}>
        <ProductsCatalogView initialProducts={products} defaultCategory={slug} />
      </Suspense>
    </div>
  );
}
