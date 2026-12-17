'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Star,
  ShoppingCart,
  Heart,
  CheckCircle2,
  Truck,
  Car,
  ShieldCheck,
  RotateCcw,
  Plus,
  Minus,
  Maximize2,
  Clock,
  Check,
  PackagePlus,
  ChevronRight,
  X,
} from 'lucide-react';
import { Product } from '@/types/product';
import { formatPrice, FREE_SHIPPING_THRESHOLD } from '@/utils/currency';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';
import { useVehicleStore } from '@/store/vehicle.store';
import { useUIStore } from '@/store/ui.store';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const router = useRouter();
  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { currentVehicle } = useVehicleStore();
  const { openVehicleModal } = useUIStore();

  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);
  const [dispatchWindow, setDispatchWindow] = useState('3h 25m');
  const [activeTab, setActiveTab] = useState<'specs' | 'fitment' | 'warranty'>(
    'specs'
  );

  const primaryCategory = product.productCategories?.[0];

  const bundleOptions = relatedProducts.slice(0, 2);
  const [selectedBundleIds, setSelectedBundleIds] = useState<string[]>(() =>
    relatedProducts.slice(0, 1).map((p) => String(p.id))
  );

  useEffect(() => {
    const updateDispatch = () => {
      const now = new Date();
      const cutoff = new Date(now);
      cutoff.setHours(16, 0, 0, 0);
      if (now >= cutoff) {
        cutoff.setDate(cutoff.getDate() + 1);
      }
      const diffMin = Math.max(1, Math.floor((cutoff.getTime() - now.getTime()) / 60000));
      const h = Math.floor(diffMin / 60);
      const m = diffMin % 60;
      setDispatchWindow(`${h}h ${m}m`);
    };
    const id = setInterval(updateDispatch, 30000);
    return () => clearInterval(id);
  }, []);

  const images =
    product.galleryImages && product.galleryImages.length > 0
      ? [product.image, ...product.galleryImages].filter(Boolean)
      : [product.image];

  const currentImage = images[activeImageIndex] || product.image;
  const isWishlisted = isInWishlist(product.id);

  const numericPrice =
    parseFloat((product.salePrice || product.price || '0').replace(/[^0-9.]/g, '')) ||
    149990;
  const numericRegular = product.regularPrice
    ? parseFloat(product.regularPrice.replace(/[^0-9.]/g, ''))
    : 0;
  const savingsAmount =
    numericRegular > numericPrice ? Math.round(numericRegular - numericPrice) : 0;
  const savingsPercent =
    numericRegular > numericPrice
      ? Math.round(((numericRegular - numericPrice) / numericRegular) * 100)
      : 0;

  const toggleBundleItem = (id: string) => {
    setSelectedBundleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = () => {
    addItem({
      id: String(product.id),
      productId: String(product.id),
      name: product.name,
      slug: product.slug,
      brand: product.brand || 'Brembo',
      sku: product.sku || undefined,
      price: numericPrice,
      formattedPrice: product.salePrice || product.price || formatPrice(numericPrice),
      quantity,
      image: product.image?.sourceUrl || undefined,
      stockStatus: product.stockStatus,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem({
      id: String(product.id),
      productId: String(product.id),
      name: product.name,
      slug: product.slug,
      brand: product.brand || 'Brembo',
      sku: product.sku || undefined,
      price: numericPrice,
      formattedPrice: product.salePrice || product.price || formatPrice(numericPrice),
      quantity,
      image: product.image?.sourceUrl || undefined,
      stockStatus: product.stockStatus,
    });
    router.push('/checkout');
  };

  const handleAddBundle = () => {
    handleAddToCart();
    bundleOptions.forEach((rel) => {
      if (selectedBundleIds.includes(String(rel.id))) {
        const relPrice =
          parseFloat((rel.salePrice || rel.price || '0').replace(/[^0-9.]/g, '')) || 0;
        addItem({
          id: String(rel.id),
          productId: String(rel.id),
          name: rel.name,
          slug: rel.slug,
          brand: rel.brand || undefined,
          sku: rel.sku || undefined,
          price: relPrice,
          formattedPrice: rel.salePrice || rel.price || formatPrice(relPrice),
          quantity: 1,
          image: rel.image?.sourceUrl || undefined,
          stockStatus: rel.stockStatus,
        });
      }
    });
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 2000);
  };

  const bundleTotal =
    numericPrice * quantity +
    bundleOptions
      .filter((rel) => selectedBundleIds.includes(String(rel.id)))
      .reduce(
        (sum, rel) =>
          sum +
          (parseFloat((rel.salePrice || rel.price || '0').replace(/[^0-9.]/g, '')) || 0),
        0
      );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* 1. CLEAN SINGLE-LINE BREADCRUMBS */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500 overflow-hidden"
      >
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap rounded-md px-1.5 py-0.5 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <Link
          href={primaryCategory ? `/products?category=${primaryCategory.slug}` : '/products'}
          className="shrink-0 whitespace-nowrap rounded-md px-1.5 py-0.5 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          {primaryCategory?.name || 'All Parts'}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span className="min-w-0 truncate font-semibold text-slate-900 px-1">
          {product.name}
        </span>
      </nav>

      {/* 2. MAIN PRODUCT SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14">
        {/* LEFT COLUMN: FULL-BLEED INTERACTIVE GALLERY */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Showcase Image (Fills Box Edge-to-Edge) */}
          <div className="group relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-sm">
            {currentImage?.sourceUrl ? (
              <Image
                src={currentImage.sourceUrl}
                alt={currentImage.altText || product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-103"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-400 text-base font-medium">
                No Preview Available
              </div>
            )}

            {/* Subtle top/bottom edge contrast */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-slate-950/10" />

            {/* Floating Badges */}
            <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2 pointer-events-none">
              {savingsPercent > 0 && (
                <span className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-black uppercase tracking-wider text-white shadow-sm">
                  −{savingsPercent}% OFF
                </span>
              )}
              {product.isGuaranteedFit !== false && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 backdrop-blur-md px-2.5 py-1 text-xs font-bold text-emerald-800 shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Direct Fit</span>
                </span>
              )}
            </div>

            {currentImage?.sourceUrl && (
              <button
                type="button"
                onClick={() => setIsZoomOpen(true)}
                className="absolute bottom-3.5 right-3.5 p-2.5 rounded-xl bg-white/90 backdrop-blur-md hover:bg-white text-slate-800 shadow-md transition-all hover:scale-105"
                aria-label="Enlarge product image"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Thumbnails Row (Full-Bleed) */}
          {images.length > 1 && (
            <div className="grid grid-cols-5 gap-3">
              {images.map((img, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative aspect-square rounded-xl border overflow-hidden transition-all bg-slate-100 ${
                    activeImageIndex === idx
                      ? 'border-red-600 ring-2 ring-red-600/25 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 opacity-80 hover:opacity-100'
                  }`}
                >
                  {img?.sourceUrl && (
                    <Image
                      src={img.sourceUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: PRODUCT INFO & BUY BOX */}
        <div className="lg:col-span-5 space-y-6">
          {/* Title & Codes */}
          <div className="space-y-2.5">
            {product.brand && (
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-red-600">
                {product.brand}
              </span>
            )}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
              {product.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-500 pt-0.5">
              {product.sku && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 border border-slate-200/80">
                  <span className="text-slate-500">SKU:</span>
                  <code className="font-mono font-bold text-slate-900">
                    {product.sku}
                  </code>
                </span>
              )}
              {product.oem && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 border border-slate-200/80">
                  <span className="text-slate-500">OEM:</span>
                  <code className="font-mono font-bold text-slate-900">
                    {product.oem}
                  </code>
                </span>
              )}
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2.5 pt-1">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <span className="text-sm font-bold text-slate-900">
              {product.rating || 4.9}
            </span>
            <span className="text-sm text-slate-500 font-medium">
              ({product.reviewCount || 124} Verified Reviews)
            </span>
          </div>

          {/* COMPATIBILITY CHECK CARD */}
          <div className="rounded-2xl border border-red-200 bg-red-50/50 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-red-600/10 flex items-center justify-center text-red-600">
                  <Car className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-slate-900">
                  Compatibility Guarantee
                </span>
              </div>
              <button
                onClick={openVehicleModal}
                className="text-xs font-bold text-red-600 hover:text-red-700 underline underline-offset-2"
              >
                Change Vehicle
              </button>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-red-100">
              <div className="text-sm text-slate-700">
                <span className="text-slate-500 block text-xs">Selected Garage Vehicle:</span>
                <p className="font-bold text-slate-900 mt-0.5">
                  {currentVehicle
                    ? `${currentVehicle.year} ${currentVehicle.make} ${currentVehicle.model} ${currentVehicle.engine}`
                    : '2022 Porsche 911 (992) GT3'}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-lg shrink-0 self-start sm:self-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                100% Guaranteed Fit
              </span>
            </div>
          </div>

          {/* PRICING & STOCK URGENCY */}
          <div className="space-y-3 pt-3 border-t border-slate-200">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold text-red-600 tracking-tight">
                {product.salePrice || product.price || '₹1,49,990'}
              </span>
              {numericRegular > numericPrice && product.regularPrice && (
                <span className="text-base sm:text-lg font-semibold text-slate-400 line-through">
                  {product.regularPrice}
                </span>
              )}
              {savingsAmount > 0 && (
                <span className="inline-flex items-center rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
                  Save {formatPrice(savingsAmount)} ({savingsPercent}% OFF)
                </span>
              )}
              {numericPrice >= FREE_SHIPPING_THRESHOLD && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-bold text-emerald-700 uppercase">
                  Free Shipping
                </span>
              )}
            </div>

            {product.shortDescription && (
              <p className="text-sm text-slate-600 leading-relaxed">
                {product.shortDescription.replace(/<[^>]*>/g, '')}
              </p>
            )}

            <div className="flex flex-col gap-1.5 text-sm">
              <div className="flex items-center gap-2 font-semibold text-emerald-700">
                <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {product.stockQuantity && product.stockQuantity <= 20
                    ? `In Stock (${product.stockQuantity} left) — Ships Today`
                    : 'In Stock & Ready to Ship'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>
                  Order within <strong className="text-slate-900">{dispatchWindow}</strong> for same-day dispatch
                </span>
              </div>
            </div>
          </div>

          {/* QUANTITY & ACTIONS */}
          <div className="space-y-4 pt-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center h-12 rounded-xl border border-slate-300 bg-white shadow-2xs">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="h-full px-3.5 text-slate-500 hover:text-slate-900 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="h-full px-3.5 text-slate-500 hover:text-slate-900 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() =>
                    toggleWishlist({
                      id: String(product.id),
                      name: product.name,
                      slug: product.slug,
                      price: product.price || '₹1,49,990',
                      image: product.image?.sourceUrl || undefined,
                      brand: product.brand || undefined,
                    })
                  }
                  className={`h-12 w-12 flex items-center justify-center rounded-xl border transition-colors ${
                    isWishlisted
                      ? 'border-red-600 bg-red-50 text-red-600'
                      : 'border-slate-300 text-slate-600 hover:border-red-600 hover:text-red-600'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart
                    className="w-5 h-5"
                    fill={isWishlisted ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <button
                onClick={handleAddToCart}
                className="w-full h-14 flex items-center justify-center gap-2.5 rounded-xl bg-red-600 px-6 text-sm sm:text-base font-bold uppercase tracking-wider text-white shadow-lg shadow-red-600/25 hover:bg-red-700 active:scale-98 transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>{added ? 'Added to Cart!' : 'Add to Cart'}</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full h-14 flex items-center justify-center px-6 rounded-xl bg-slate-950 text-sm sm:text-base font-bold uppercase tracking-wider text-white shadow-md hover:bg-slate-800 active:scale-98 transition-all"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Value Highlights */}
          <div className="pt-5 border-t border-slate-200 grid grid-cols-2 gap-4 text-sm text-slate-700 font-medium">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-red-600 shrink-0" />
              <span>2-Year Track Warranty</span>
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-5 h-5 text-red-600 shrink-0" />
              <span>30-Day Hassle-Free Returns</span>
            </div>
          </div>

          {/* Complete the Job Bundle (AOV Booster) */}
          {bundleOptions.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PackagePlus className="w-4 h-4 text-red-600" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Complete The Job
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-500">
                  Bundle Total: <strong className="text-slate-950">{formatPrice(bundleTotal)}</strong>
                </span>
              </div>

              <div className="space-y-2">
                {bundleOptions.map((rel) => {
                  const isChecked = selectedBundleIds.includes(String(rel.id));
                  return (
                    <label
                      key={rel.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 cursor-pointer hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleBundleItem(String(rel.id))}
                          className="h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-600 shrink-0"
                        />
                        <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                          {rel.name}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-slate-900 shrink-0">
                        {rel.salePrice || rel.price}
                      </span>
                    </label>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleAddBundle}
                disabled={selectedBundleIds.length === 0}
                className="w-full h-10 rounded-xl bg-slate-900 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800 transition-colors disabled:opacity-40 flex items-center justify-center gap-1.5"
              >
                {bundleAdded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Bundle Added to Cart!</span>
                  </>
                ) : (
                  <span>Add Selected With This Part</span>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3. PRODUCT SPECIFICATIONS & DETAILS */}
      <div className="border-t border-slate-200 pt-12 pb-16">
        <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider transition-colors shrink-0 ${
              activeTab === 'specs'
                ? 'border-b-2 border-red-600 text-red-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab('fitment')}
            className={`pb-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider transition-colors shrink-0 ${
              activeTab === 'fitment'
                ? 'border-b-2 border-red-600 text-red-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Guaranteed Fitment Guide
          </button>
          <button
            onClick={() => setActiveTab('warranty')}
            className={`pb-4 px-6 text-sm sm:text-base font-bold uppercase tracking-wider transition-colors shrink-0 ${
              activeTab === 'warranty'
                ? 'border-b-2 border-red-600 text-red-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Warranty & Installation
          </button>
        </div>

        <div className="pt-8">
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-base">
              <div className="space-y-3.5">
                <div className="flex justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-500">Manufacturer / Brand</span>
                  <span className="font-semibold text-slate-900">
                    {product.brand || 'OEM Certified'}
                  </span>
                </div>
                <div className="flex justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-500">Part Number (SKU)</span>
                  <span className="font-mono font-semibold text-slate-900">
                    {product.sku || 'Verified OEM'}
                  </span>
                </div>
                <div className="flex justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-500">Category</span>
                  <span className="font-semibold text-slate-900">
                    {primaryCategory?.name || 'Automotive Spare Part'}
                  </span>
                </div>
              </div>
              <div className="space-y-3.5">
                <div className="flex justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-500">Fitment Standard</span>
                  <span className="font-semibold text-slate-900">
                    Direct OEM Bolt-On Replacement
                  </span>
                </div>
                <div className="flex justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-500">Availability</span>
                  <span className="font-semibold text-emerald-700">
                    {product.stockStatus === 'OUT_OF_STOCK' ? 'Out of Stock' : 'In Stock & Ready'}
                  </span>
                </div>
                <div className="flex justify-between py-2.5 border-b border-slate-100">
                  <span className="text-slate-500">Warranty Coverage</span>
                  <span className="font-semibold text-slate-900">
                    2-Year Manufacturer Warranty
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fitment' && (
            <div className="space-y-4 text-sm sm:text-base text-slate-700 max-w-2xl leading-relaxed">
              <p className="font-medium text-slate-900">
                Engineered to meet or exceed OEM specifications for reliable direct fitment.
              </p>
              {product.compatibleVehicles && product.compatibleVehicles.length > 0 ? (
                <ul className="list-disc pl-5 space-y-2 font-medium text-slate-800">
                  {product.compatibleVehicles.map((vehicle) => (
                    <li key={vehicle}>{vehicle}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-600">
                  Verified compatible with {currentVehicle ? `${currentVehicle.year} ${currentVehicle.make} ${currentVehicle.model}` : 'selected passenger and performance vehicles'}. Select your vehicle in the garage bar above to confirm exact fitment.
                </p>
              )}
            </div>
          )}

          {activeTab === 'warranty' && (
            <div className="space-y-4 text-sm sm:text-base text-slate-700 max-w-2xl leading-relaxed">
              <p>
                Backed by our <strong>2-Year Limited Performance Warranty</strong>,
                covering manufacturing defects and premature component wear.
              </p>
              <p>
                Includes 30-day hassle-free returns on unused components in original packaging.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* IMAGE ZOOM LIGHTBOX MODAL */}
      {isZoomOpen && currentImage?.sourceUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4"
          onClick={() => setIsZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsZoomOpen(false)}
            aria-label="Close enlarged view"
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative w-full max-w-4xl aspect-4/3 rounded-2xl overflow-hidden bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentImage.sourceUrl}
              alt={currentImage.altText || product.name}
              fill
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* 4. RELATED PRODUCTS */}
      <section className="pt-10 border-t border-slate-200 pb-20 lg:pb-0">
        <h2 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">
          Related Components
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} variant="catalog" />
          ))}
        </div>
      </section>

      {/* MOBILE STICKY BUY BAR */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-500 truncate">
              {product.name}
            </div>
            <div className="text-lg font-black text-slate-950">
              {product.salePrice || product.price || formatPrice(numericPrice)}
            </div>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="h-11 px-5 rounded-xl bg-red-600 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-700 shrink-0 flex items-center gap-1.5 shadow-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{added ? 'Added!' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
