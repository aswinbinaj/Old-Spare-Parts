import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { ProductService } from '@/services/product.service';
import { ProductDetailView } from '@/components/product/ProductDetailView';
import { toNextMetadata } from '@/utils/seo';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { product, seo } = await ProductService.getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found | Eluvathingal Spare Parts',
    };
  }

  return toNextMetadata(seo, {
    title: `${product.name} | Eluvathingal Spare Parts`,
    description: product.shortDescription || 'Performance replacement parts with guaranteed fitment.',
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const { product } = await ProductService.getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = ProductService.getRelatedProducts(slug);

  return (
    <div className="min-h-screen bg-white">
      <ProductDetailView product={product} relatedProducts={relatedProducts} />
    </div>
  );
}
