'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Car,
  Lock,
  Check,
} from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { useVehicleStore } from '@/store/vehicle.store';
import { formatPrice, FREE_SHIPPING_THRESHOLD } from '@/utils/currency';

const emptySubscribe = () => () => {};

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, getTotals } =
    useCartStore();
  const { currentVehicle } = useVehicleStore();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useVehicleStore.persist.rehydrate();
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-red-600 animate-spin" />
      </div>
    );
  }

  const totals = getTotals();
  const discountAmount = promoApplied
    ? Math.round(totals.subtotal * 0.1 * 100) / 100
    : 0;
  const finalTotal = Math.max(0, totals.total - discountAmount);
  const freeShippingThreshold = FREE_SHIPPING_THRESHOLD;
  const progressToFreeShipping = Math.min(
    100,
    (totals.subtotal / freeShippingThreshold) * 100
  );
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - totals.subtotal
  );

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'TRACKDAY10') {
      setPromoApplied(true);
      setPromoError(null);
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code. Try TRACKDAY10 for 10% off.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 sm:py-14 font-sans">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* HEADER ROW */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-8 border-b border-slate-200 gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Shopping Cart
            </h1>
            {items.length > 0 && (
              <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-bold text-slate-700">
                {totals.itemCount} {totals.itemCount === 1 ? 'part' : 'parts'}
              </span>
            )}
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-bold text-slate-500 hover:text-red-600 transition-colors self-start sm:self-auto"
            >
              Clear cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-20 px-6 text-center shadow-2xs">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400 mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-slate-500 max-w-sm">
              Browse genuine OEM and performance spare parts for your vehicle.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-red-700 transition-colors"
            >
              <span>Browse Parts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: ITEMS & FREE SHIPPING BAR */}
            <div className="lg:col-span-8 space-y-5">
              {/* Free Shipping Tracker */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-2">
                <div className="flex items-center justify-between text-sm">
                  {remainingForFreeShipping > 0 ? (
                    <span className="text-slate-700">
                      Add{' '}
                      <strong className="text-red-600">
                        {formatPrice(remainingForFreeShipping)}
                      </strong>{' '}
                      more for <strong>Free Standard Shipping</strong>
                    </span>
                  ) : (
                    <span className="font-bold text-emerald-700 flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600" />
                      Free Standard Shipping unlocked!
                    </span>
                  )}
                  <span className="text-xs font-bold text-slate-400 font-mono">
                    {formatPrice(totals.subtotal)} / {formatPrice(freeShippingThreshold)}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-red-600 transition-all duration-500"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs divide-y divide-slate-100 overflow-hidden">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex gap-4 items-center flex-1 min-w-0">
                      <div className="relative w-20 h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                        <Image
                          src={
                            item.image && !item.image.startsWith('/images/products/')
                              ? item.image
                              : 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=800&q=80'
                          }
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        {item.brand && (
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                            {item.brand}
                          </span>
                        )}
                        <Link
                          href={`/product/${item.slug}`}
                          className="text-sm sm:text-base font-bold text-slate-900 hover:text-red-600 line-clamp-2 transition-colors"
                        >
                          {item.name}
                        </Link>
                        <span className="text-xs font-semibold text-slate-500 block">
                          {formatPrice(item.price)} each
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center rounded-xl border border-slate-300 bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-slate-500 hover:text-slate-900"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-slate-500 hover:text-slate-900"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-base font-extrabold text-slate-950 min-w-[5.5rem] text-right">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {currentVehicle && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <Car className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm text-slate-700">
                    Direct fitment checked for{' '}
                    <strong className="text-slate-900">
                      {currentVehicle.year} {currentVehicle.make} {currentVehicle.model}
                    </strong>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
                <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-900">
                      {formatPrice(totals.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-semibold text-slate-900">
                      {totals.shipping === 0 ? (
                        <span className="text-emerald-700 font-bold">FREE</span>
                      ) : (
                        formatPrice(totals.shipping)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated GST (18%)</span>
                    <span className="font-semibold text-slate-900">
                      {formatPrice(totals.tax)}
                    </span>
                  </div>

                  {promoApplied && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Discount (10%)</span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-slate-200 flex justify-between text-lg font-extrabold text-slate-950">
                    <span>Total</span>
                    <span className="text-red-600">{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                {/* Promo Voucher Code */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Promo code (TRACKDAY10)"
                      className="w-full h-10 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold uppercase text-slate-800 placeholder-slate-400 focus:border-red-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="h-10 px-4 rounded-xl bg-slate-900 text-xs font-bold text-white hover:bg-slate-800 transition-colors shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-xs text-emerald-700 font-semibold">
                      ✓ 10% discount applied
                    </p>
                  )}
                  {promoError && (
                    <p className="text-xs text-red-600 font-semibold">
                      {promoError}
                    </p>
                  )}
                </div>

                {/* Checkout CTA */}
                <Link
                  href="/checkout"
                  className="w-full h-13 flex items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-bold text-white shadow-md shadow-red-600/20 hover:bg-red-700 transition-all"
                >
                  <Lock className="w-4 h-4" />
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Trust Badges */}
                <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>256-Bit SSL Encrypted Checkout</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Tracked Courier Delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>30-Day Hassle-Free Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
