'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Trash2, Plus, Minus, ShoppingBag, Lock, Check, Tag } from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { formatPrice, FREE_SHIPPING_THRESHOLD } from '@/utils/currency';

const emptySubscribe = () => () => {};

const MINI_CART_UPSELL = {
  id: 'rel-fluid',
  productId: 'rel-fluid',
  name: 'Racing Brake Fluid DOT 4 - 500ml',
  slug: 'racing-brake-fluid-dot-4-500ml',
  brand: 'Motul',
  sku: 'MAP-MOT-DOT4',
  price: 1199,
  formattedPrice: '₹1,199',
  image:
    'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
  stockStatus: 'IN_STOCK' as const,
};

export function MiniCart() {
  const { items, isOpen, closeCart, addItem, updateQuantity, removeItem, getTotals } =
    useCartStore();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  if (!mounted || !isOpen) return null;

  const hasUpsell = items.some((i) => i.id === MINI_CART_UPSELL.id);

  const totals = getTotals();
  const freeShippingThreshold = FREE_SHIPPING_THRESHOLD;
  const progressToFreeShipping = Math.min(
    100,
    (totals.subtotal / freeShippingThreshold) * 100
  );
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - totals.subtotal
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 bg-slate-50/70">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Your Cart
                </h2>
                <span className="text-xs text-slate-500 font-medium">
                  {totals.itemCount} {totals.itemCount === 1 ? 'part added' : 'parts added'}
                </span>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-full transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Tracker */}
          <div className="px-6 py-3.5 bg-red-50/60 border-b border-red-100 text-xs sm:text-sm text-slate-700">
            {remainingForFreeShipping > 0 ? (
              <p>
                Add{' '}
                <span className="font-bold text-red-600">
                  {formatPrice(remainingForFreeShipping)}
                </span>{' '}
                more for <span className="font-bold">FREE Express Shipping</span>
              </p>
            ) : (
              <p className="font-bold text-emerald-700 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                You unlocked FREE Express Shipping!
              </p>
            )}
            <div className="mt-2 w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-red-600 transition-all duration-300 rounded-full"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-slate-100">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4 text-slate-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  Your cart is empty
                </h3>
                <p className="mt-1 text-sm text-slate-500 max-w-xs">
                  Discover precision auto components tailored for your vehicle.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-sm hover:bg-red-700 transition-colors"
                >
                  Explore Parts
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-4 flex gap-4 items-center">
                  <div className="relative w-20 h-20 rounded-xl border border-slate-200 bg-slate-100 overflow-hidden shrink-0">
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

                  <div className="flex-1 min-w-0 space-y-1">
                    {item.brand && (
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        {item.brand}
                      </span>
                    )}
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="text-sm font-semibold text-slate-900 hover:text-red-600 line-clamp-2 leading-snug transition-colors"
                    >
                      {item.name}
                    </Link>
                    <div className="text-sm font-extrabold text-slate-950">
                      {formatPrice(item.price)}
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center border border-slate-300 rounded-lg bg-white shadow-2xs">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-slate-500 hover:text-slate-900 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-xs font-bold text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-slate-500 hover:text-slate-900 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-slate-400 hover:text-red-600 p-1.5 rounded-lg transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Upsell + Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-5 sm:p-6 border-t border-slate-200 bg-slate-50/80 space-y-3.5">
              {!hasUpsell && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative h-10 w-10 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                      <Image
                        src={MINI_CART_UPSELL.image}
                        alt={MINI_CART_UPSELL.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {MINI_CART_UPSELL.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Essential add-on • <strong className="text-slate-900">{MINI_CART_UPSELL.formattedPrice}</strong>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addItem(MINI_CART_UPSELL)}
                    className="h-8 px-3 rounded-lg bg-slate-900 text-[11px] font-bold text-white hover:bg-slate-800 shrink-0 transition-colors"
                  >
                    + Add
                  </button>
                </div>
              )}

              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-amber-50/80 border border-amber-200/70 rounded-lg px-3 py-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>
                  Use code <strong className="font-mono text-slate-900">TRACKDAY10</strong> at checkout for 10% off
                </span>
              </div>

              <div className="flex justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">
                  {formatPrice(totals.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Estimated Shipping</span>
                <span className="font-bold text-slate-900">
                  {totals.shipping === 0 ? (
                    <span className="text-emerald-700 font-extrabold">FREE</span>
                  ) : (
                    formatPrice(totals.shipping)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-950 pt-2 border-t border-slate-200">
                <span>Estimated Total</span>
                <span className="text-red-600">{formatPrice(totals.total)}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="w-full h-12 flex items-center justify-center py-2.5 px-4 rounded-xl border border-slate-300 bg-white text-sm font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50 transition-colors shadow-2xs"
                >
                  View Cart
                </Link>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full h-12 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-red-600 text-sm font-bold uppercase tracking-wider text-white shadow-md hover:bg-red-700 transition-colors"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Checkout</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
