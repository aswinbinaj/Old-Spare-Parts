'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ShieldCheck,
  Lock,
  CreditCard,
  Truck,
  CheckCircle2,
  ArrowLeft,
  Car,
  Check,
  ShoppingBag,
  Banknote,
  Tag,
} from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import { useVehicleStore } from '@/store/vehicle.store';
import { checkoutFormSchema, CheckoutFormData } from '@/lib/validators';
import {
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  EXPRESS_SHIPPING_COST,
  OVERNIGHT_SHIPPING_COST,
} from '@/utils/currency';

const emptySubscribe = () => () => {};

export default function CheckoutPage() {
  const { items, clearCart, getTotals } = useCartStore();
  const { currentVehicle } = useVehicleStore();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showPromo, setShowPromo] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<{
    orderNumber: string;
    total: number;
    email: string;
  } | null>(null);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useVehicleStore.persist.rehydrate();
  }, []);

  const totals = getTotals();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      email: '',
      phone: '',
      firstName: '',
      lastName: '',
      address: '',
      apartment: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
      shippingMethod: 'standard',
      paymentMethod: 'credit-card',
      vehicleYear: currentVehicle?.year || '',
      vehicleMake: currentVehicle?.make || '',
      vehicleModel: currentVehicle?.model || '',
    },
  });

  const selectedShipping = useWatch({ control, name: 'shippingMethod' });
  const selectedPayment = useWatch({ control, name: 'paymentMethod' });

  let shippingCost =
    totals.subtotal > FREE_SHIPPING_THRESHOLD || totals.subtotal === 0
      ? 0
      : STANDARD_SHIPPING_COST;
  if (selectedShipping === 'express') shippingCost = EXPRESS_SHIPPING_COST;
  if (selectedShipping === 'overnight') shippingCost = OVERNIGHT_SHIPPING_COST;

  const discountAmount = promoApplied
    ? Math.round(totals.subtotal * 0.1 * 100) / 100
    : 0;
  const calculatedTotal = Math.max(
    0,
    totals.subtotal + shippingCost + totals.tax - discountAmount
  );

  const handleApplyPromo = () => {
    const normalized = promoCode.trim().toUpperCase();
    if (normalized === 'TRACKDAY10') {
      setPromoApplied(true);
      setPromoError(null);
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code. Try TRACKDAY10 for 10% off.');
    }
  };

  const onSubmit = async (data: CheckoutFormData) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          promoCode: promoApplied ? 'TRACKDAY10' : undefined,
          vehicleYear: currentVehicle?.year || data.vehicleYear,
          vehicleMake: currentVehicle?.make || data.vehicleMake,
          vehicleModel: currentVehicle?.model || data.vehicleModel,
          items: items.map((i) => ({
            id: i.id,
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setOrderResult({
          orderNumber: resData.orderNumber,
          total: resData.summary.total,
          email: resData.customer.email,
        });
        clearCart();
      } else {
        setSubmitError(resData.error || 'Please double-check your details and try again.');
      }
    } catch {
      setSubmitError('Network error while placing your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-red-600 animate-spin" />
      </div>
    );
  }

  // ORDER SUCCESS SCREEN
  if (orderResult) {
    return (
      <div className="min-h-screen bg-slate-50/50 py-14 sm:py-20">
        <div className="mx-auto max-w-lg px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                <Check className="w-3.5 h-3.5" />
                <span>Order Confirmed</span>
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Thank you for your order!
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Confirmation and tracking details sent to{' '}
                <strong className="text-slate-900">{orderResult.email}</strong>.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5 text-left border border-slate-200 space-y-3 text-sm">
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-200">
                <span className="text-slate-500">Order Number</span>
                <span className="font-mono font-bold text-slate-900">
                  {orderResult.orderNumber}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Total Paid</span>
                <span className="font-extrabold text-slate-950 text-base">
                  {formatPrice(orderResult.total)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Status</span>
                <span className="font-semibold text-emerald-700">
                  Preparing for dispatch
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/products"
                className="flex-1 inline-flex items-center justify-center rounded-xl bg-red-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-red-700 transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                href="/account"
                className="flex-1 inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                View Orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY CART GUARD
  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-slate-50/40 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-2xs space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">
            Your cart is empty
          </h1>
          <p className="text-sm text-slate-500">
            Add spare parts to your cart before checking out.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-red-700 transition-colors"
          >
            Browse Parts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 py-8 sm:py-12 font-sans">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* TOP HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Cart</span>
            </Link>
            <span className="text-slate-300">/</span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Checkout
            </h1>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secure Checkout</span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: 3 CLEAN SECTIONS */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. CONTACT & SHIPPING ADDRESS */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-5">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    1
                  </span>
                  <span>Contact &amp; Delivery Address</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      className="w-full h-11 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 font-semibold">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      {...register('phone')}
                      className="w-full h-11 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
                      placeholder="+1 (555) 234-5678"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 font-semibold">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      autoComplete="given-name"
                      {...register('firstName')}
                      className="w-full h-11 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
                      placeholder="First name"
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs text-red-600 font-semibold">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      autoComplete="family-name"
                      {...register('lastName')}
                      className="w-full h-11 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
                      placeholder="Last name"
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-xs text-red-600 font-semibold">
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="address"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Street Address
                    </label>
                    <input
                      id="address"
                      type="text"
                      autoComplete="street-address"
                      {...register('address')}
                      className="w-full h-11 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
                      placeholder="123 Main Street, Apt or Suite"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-red-600 font-semibold">
                        {errors.address.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      City
                    </label>
                    <input
                      id="city"
                      type="text"
                      autoComplete="address-level2"
                      {...register('city')}
                      className="w-full h-11 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
                      placeholder="City"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-600 font-semibold">
                        {errors.city.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="state"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        State
                      </label>
                      <input
                        id="state"
                        type="text"
                        autoComplete="address-level1"
                        {...register('state')}
                        className="w-full h-11 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
                        placeholder="State"
                      />
                      {errors.state && (
                        <p className="mt-1 text-xs text-red-600 font-semibold">
                          {errors.state.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="postalCode"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        ZIP / Postal
                      </label>
                      <input
                        id="postalCode"
                        type="text"
                        autoComplete="postal-code"
                        {...register('postalCode')}
                        className="w-full h-11 rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/10"
                        placeholder="ZIP"
                      />
                      {errors.postalCode && (
                        <p className="mt-1 text-xs text-red-600 font-semibold">
                          {errors.postalCode.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. SHIPPING METHOD */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    2
                  </span>
                  <span>Shipping Speed</span>
                </h2>

                <div className="space-y-2.5">
                  <label
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedShipping === 'standard'
                        ? 'border-red-600 bg-red-50/30 ring-1 ring-red-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        value="standard"
                        {...register('shippingMethod')}
                        className="text-red-600 focus:ring-red-600 h-4 w-4"
                      />
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          Standard Shipping
                        </div>
                        <div className="text-xs text-slate-500">
                          3–5 business days
                        </div>
                      </div>
                    </div>
                    <span className="text-sm font-bold">
                      {totals.subtotal > FREE_SHIPPING_THRESHOLD ? (
                        <span className="text-emerald-700">FREE</span>
                      ) : (
                        formatPrice(STANDARD_SHIPPING_COST)
                      )}
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedShipping === 'express'
                        ? 'border-red-600 bg-red-50/30 ring-1 ring-red-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        value="express"
                        {...register('shippingMethod')}
                        className="text-red-600 focus:ring-red-600 h-4 w-4"
                      />
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          Express 2-Day
                        </div>
                        <div className="text-xs text-slate-500">
                          2 business days
                        </div>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {formatPrice(EXPRESS_SHIPPING_COST)}
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedShipping === 'overnight'
                        ? 'border-red-600 bg-red-50/30 ring-1 ring-red-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        value="overnight"
                        {...register('shippingMethod')}
                        className="text-red-600 focus:ring-red-600 h-4 w-4"
                      />
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          Next-Day Overnight
                        </div>
                        <div className="text-xs text-slate-500">
                          Next business morning
                        </div>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {formatPrice(OVERNIGHT_SHIPPING_COST)}
                    </span>
                  </label>
                </div>
              </section>

              {/* 3. PAYMENT METHOD */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    3
                  </span>
                  <span>Payment Method</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label
                    className={`flex items-center gap-2.5 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      selectedPayment === 'credit-card'
                        ? 'border-red-600 bg-red-50/30 ring-1 ring-red-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value="credit-card"
                      {...register('paymentMethod')}
                      className="text-red-600 focus:ring-red-600 h-4 w-4"
                    />
                    <CreditCard className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-bold text-slate-800">Card</span>
                  </label>

                  <label
                    className={`flex items-center gap-2.5 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      selectedPayment === 'paypal'
                        ? 'border-red-600 bg-red-50/30 ring-1 ring-red-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value="paypal"
                      {...register('paymentMethod')}
                      className="text-red-600 focus:ring-red-600 h-4 w-4"
                    />
                    <span className="text-sm font-bold text-slate-800">PayPal</span>
                  </label>

                  <label
                    className={`flex items-center gap-2.5 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      selectedPayment === 'cod'
                        ? 'border-red-600 bg-red-50/30 ring-1 ring-red-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value="cod"
                      {...register('paymentMethod')}
                      className="text-red-600 focus:ring-red-600 h-4 w-4"
                    />
                    <Banknote className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-bold text-slate-800">
                      Pay on Delivery
                    </span>
                  </label>
                </div>

                {selectedPayment === 'credit-card' && (
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="4000 1234 5678 4242"
                        className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-red-600 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Expiry (MM/YY)
                        </label>
                        <input
                          type="text"
                          placeholder="12/28"
                          className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-red-600 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          CVC
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="123"
                          className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-mono text-slate-900 focus:border-red-600 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {selectedPayment === 'paypal' && (
                  <p className="rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs text-slate-600">
                    You will complete your payment securely via PayPal after placing the order.
                  </p>
                )}

                {selectedPayment === 'cod' && (
                  <p className="rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs text-slate-600">
                    Pay with cash or card at your doorstep when your spare parts arrive.
                  </p>
                )}
              </section>
            </div>

            {/* RIGHT COLUMN: CLEAN STICKY ORDER SUMMARY */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h2 className="text-base font-bold text-slate-900">
                    Order Summary ({totals.itemCount})
                  </h2>
                  <Link
                    href="/cart"
                    className="text-xs font-bold text-red-600 hover:text-red-700"
                  >
                    Edit cart
                  </Link>
                </div>

                {/* Items */}
                <div className="space-y-3.5 max-h-64 overflow-y-auto pt-1.5 pr-1">
                  {items.map((item) => {
                    const thumbSrc =
                      item.image && !item.image.startsWith('/images/products/')
                        ? item.image
                        : 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=800&q=80';
                    return (
                      <div key={item.id} className="flex gap-3.5 items-center">
                        <div className="relative w-14 h-14 shrink-0">
                          <div className="relative w-full h-full rounded-xl bg-slate-100 border border-slate-200 overflow-hidden">
                            <Image
                              src={thumbSrc}
                              alt={item.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <span className="absolute -top-1.5 -right-1.5 z-10 flex h-5 min-w-5 px-1 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white shadow-xs">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-slate-900 truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            Qty {item.quantity} × {formatPrice(item.price)}
                          </div>
                        </div>
                        <div className="text-sm font-bold text-slate-900">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Optional Promo Code Toggle */}
                <div className="pt-2 border-t border-slate-100">
                  {!showPromo && !promoApplied ? (
                    <button
                      type="button"
                      onClick={() => setShowPromo(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-600"
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span>Have a promo code?</span>
                    </button>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Promo code (TRACKDAY10)"
                          className="w-full h-10 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold uppercase text-slate-900 placeholder-slate-400 focus:border-red-600 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="h-10 px-4 rounded-xl bg-slate-900 text-xs font-bold text-white hover:bg-slate-800 shrink-0"
                        >
                          Apply
                        </button>
                      </div>
                      {promoApplied && (
                        <p className="text-xs font-semibold text-emerald-700">
                          ✓ 10% discount applied (TRACKDAY10)
                        </p>
                      )}
                      {promoError && (
                        <p className="text-xs font-semibold text-red-600">
                          {promoError}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Breakdown */}
                <div className="space-y-2.5 pt-3 border-t border-slate-100 text-sm text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-900">
                      {formatPrice(totals.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-semibold text-slate-900">
                      {shippingCost === 0 ? (
                        <span className="text-emerald-700 font-bold">FREE</span>
                      ) : (
                        formatPrice(shippingCost)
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
                  <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline text-lg font-extrabold text-slate-950">
                    <span>Total</span>
                    <span className="text-xl text-red-600">
                      {formatPrice(calculatedTotal)}
                    </span>
                  </div>
                </div>

                {currentVehicle && (
                  <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 border border-slate-200 flex items-center gap-2.5 text-xs text-slate-700">
                    <Car className="w-4 h-4 text-red-600 shrink-0" />
                    <span>
                      Fitment checked for{' '}
                      <strong className="text-slate-900">
                        {currentVehicle.year} {currentVehicle.make} {currentVehicle.model}
                      </strong>
                    </span>
                  </div>
                )}

                {submitError && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-13 flex items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-bold text-white shadow-md shadow-red-600/20 hover:bg-red-700 active:scale-98 transition-all disabled:opacity-50"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {submitting
                      ? 'Placing Order...'
                      : `Place Order • ${formatPrice(calculatedTotal)}`}
                  </span>
                </button>

                <p className="text-center text-xs text-slate-400">
                  Eluvathingal Spare Parts • Encrypted &amp; protected checkout
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-slate-600">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-semibold">30-Day Returns</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-slate-200">
                  <Truck className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="font-semibold">Tracked Shipping</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
