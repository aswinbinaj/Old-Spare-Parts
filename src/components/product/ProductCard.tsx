'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  ShoppingCart,
  Heart,
  CheckCircle2,
  Check,
  Eye,
  Zap,
} from 'lucide-react';
import { Product } from '@/types/product';
import { getDisplayPrice, formatPrice } from '@/utils/currency';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'catalog' | 'deal' | 'list';
}

export function ProductCard({ product, variant = 'grid' }: ProductCardProps) {
  const {
    id,
    name,
    slug,
    image,
    stockStatus,
    regularPrice,
    salePrice,
    price,
    brand = 'Brembo Racing',
    rating = 4.9,
    reviewCount = 124,
    isGuaranteedFit = true,
    isFlashDeal = false,
    sku,
  } = product;

  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const [added, setAdded] = useState(false);

  const {
    price: displayPrice,
    regularPrice: displayRegular,
    isOnSale,
  } = getDisplayPrice(price, regularPrice, salePrice);

  const isOutOfStock = stockStatus === 'OUT_OF_STOCK';
  const isWishlisted = isInWishlist(id);

  const numericPrice =
    parseFloat((salePrice || price || '0').replace(/[^0-9.]/g, '')) || 3990;
  const numericRegular = regularPrice
    ? parseFloat(regularPrice.replace(/[^0-9.]/g, ''))
    : 0;

  const discountPercent =
    product.discountPercentage ||
    (isOnSale && numericRegular > numericPrice
      ? Math.round(((numericRegular - numericPrice) / numericRegular) * 100)
      : null);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;

    addItem({
      id: String(id),
      productId: String(id),
      name,
      slug,
      brand: brand || undefined,
      sku: sku || undefined,
      price: numericPrice,
      formattedPrice: displayPrice || formatPrice(numericPrice),
      image: image?.sourceUrl || undefined,
      stockStatus,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({
      id: String(id),
      name,
      slug,
      price: displayPrice || formatPrice(numericPrice),
      image: image?.sourceUrl || undefined,
      brand: brand || undefined,
    });
  };

  const imageSrc =
    image?.sourceUrl ||
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450"><rect width="600" height="450" fill="%23f1f5f9"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui" font-size="18" font-weight="600" fill="%2364748b">Eluvathingal Spare Parts</text></svg>';

  // LIST / ROW VIEW VARIANT
  if (variant === 'list') {
    return (
      <article className="group relative flex flex-col sm:flex-row items-stretch gap-5 rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-lg">
        {/* Left Full-Bleed Image */}
        <Link
          href={`/product/${slug}`}
          className="relative aspect-16/10 sm:aspect-auto sm:w-52 bg-slate-100 overflow-hidden shrink-0 block"
        >
          <Image
            src={imageSrc}
            alt={image?.altText || name}
            fill
            sizes="(max-width: 640px) 100vw, 220px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {discountPercent ? (
            <span className="absolute top-3 left-3 rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-black uppercase text-white shadow-sm">
              −{discountPercent}%
            </span>
          ) : null}
        </Link>

        {/* Center Details */}
        <div className="flex-1 min-w-0 p-5 sm:py-5 sm:px-2 flex flex-col justify-center space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-600">
              {brand}
            </span>
            {sku && (
              <span className="font-mono text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                {sku}
              </span>
            )}
            {isGuaranteedFit && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>Direct Fit</span>
              </span>
            )}
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
            <Link href={`/product/${slug}`}>{name}</Link>
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <div className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-slate-900">{rating}</span>
              <span className="text-slate-400">({reviewCount})</span>
            </div>
            <span className="text-slate-300">•</span>
            {!isOutOfStock ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>In Stock • Ready to Ship</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-semibold text-rose-600">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span>Sold Out</span>
              </span>
            )}
          </div>

          {product.shortDescription && (
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {product.shortDescription.replace(/<[^>]*>/g, '')}
            </p>
          )}
        </div>

        {/* Right Price & Actions */}
        <div className="w-full sm:w-52 px-5 pb-5 sm:p-5 sm:border-l sm:border-slate-100 flex flex-col justify-between shrink-0 border-t sm:border-t-0 border-slate-100 pt-4">
          <div>
            <div className="text-2xl font-black tracking-tight text-slate-950">
              {displayPrice || formatPrice(numericPrice)}
            </div>
            {isOnSale && displayRegular && (
              <div className="text-xs font-semibold text-slate-400 line-through">
                {displayRegular}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 mt-4">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`flex-1 h-11 flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-xs ${
                added
                  ? 'bg-emerald-600 text-white'
                  : isOutOfStock
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-red-600 text-white hover:bg-red-700 active:scale-95'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added</span>
                </>
              ) : isOutOfStock ? (
                <span>Sold Out</span>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleToggleWishlist}
              className={`h-11 w-11 flex items-center justify-center rounded-xl border transition-colors shrink-0 ${
                isWishlisted
                  ? 'border-red-200 bg-red-50 text-red-600'
                  : 'border-slate-200 text-slate-400 hover:text-red-600 hover:border-slate-300'
              }`}
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  // STANDARD GRID / CATALOG / DEAL VARIANT (FULL-BLEED MODERN CARD)
  return (
    <article className="group relative flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/60">
      {/* Full-Bleed Edge-to-Edge Media Container */}
      <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
        <Link href={`/product/${slug}`} className="relative block w-full h-full">
          <Image
            src={imageSrc}
            alt={image?.altText || name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-slate-950/10 pointer-events-none" />
        </Link>

        {/* Top-Left Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 pointer-events-none z-10">
          {discountPercent ? (
            <span className="inline-flex items-center rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-sm">
              −{discountPercent}%
            </span>
          ) : null}

          {(isFlashDeal || variant === 'deal') && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              <Zap className="w-3 h-3 fill-current" />
              <span>Deal</span>
            </span>
          )}

          {isGuaranteedFit && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 backdrop-blur-md px-2 py-1 text-[10px] font-bold text-emerald-800 shadow-sm">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>Direct Fit</span>
            </span>
          )}
        </div>

        {/* Top-Right Floating Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 z-10 h-9 w-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm ${
            isWishlisted
              ? 'bg-red-600 text-white'
              : 'bg-white/90 backdrop-blur-md text-slate-600 hover:text-red-600 hover:bg-white hover:scale-110'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className="w-4 h-4 transition-transform active:scale-75"
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>

        {/* Bottom Hover Quick View Pill */}
        <Link
          href={`/product/${slug}`}
          className="absolute bottom-3 left-3 right-3 hidden sm:flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/95 backdrop-blur-md text-xs font-bold text-slate-900 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-md hover:bg-slate-900 hover:text-white z-10"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </Link>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Brand & SKU */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-600 truncate">
            {brand}
          </span>
          {sku && (
            <span className="font-mono text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded shrink-0">
              {sku}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[15px] sm:text-base font-bold text-slate-900 line-clamp-2 min-h-[2.75rem] leading-snug group-hover:text-red-600 transition-colors mb-3">
          <Link href={`/product/${slug}`}>{name}</Link>
        </h3>

        {/* Rating & Stock Status */}
        <div className="flex items-center justify-between gap-2 mb-4 text-xs">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-bold text-slate-900">{rating}</span>
            <span className="text-slate-400">({reviewCount})</span>
          </div>

          {!isOutOfStock ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>In Stock</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold text-rose-600">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span>Sold Out</span>
            </span>
          )}
        </div>

        {/* Price & Cart Button */}
        <div className="mt-auto pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="text-xl font-black tracking-tight text-slate-950">
              {displayPrice || formatPrice(numericPrice)}
            </div>
            {isOnSale && displayRegular && (
              <div className="text-xs font-semibold text-slate-400 line-through">
                {displayRegular}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`h-10.5 px-4 flex items-center justify-center gap-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xs ${
              added
                ? 'bg-emerald-600 text-white'
                : isOutOfStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-red-600 text-white hover:bg-red-700 active:scale-95 shadow-red-600/20'
            }`}
            aria-label={isOutOfStock ? 'Item is out of stock' : 'Add to cart'}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added</span>
              </>
            ) : isOutOfStock ? (
              <span>Sold Out</span>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
